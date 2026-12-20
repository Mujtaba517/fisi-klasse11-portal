const url = Deno.env.get('SUPABASE_URL')!;
const secret = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const anon = Deno.env.get('SUPABASE_ANON_KEY')!;
const headers = {
  'Access-Control-Allow-Origin': 'https://mujtaba517.github.io',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Cache-Control': 'no-store'
};
function reply(body:object, status=200) { return Response.json(body,{status,headers}); }
function fail(code:string,status:number){ return reply({code},status); }
async function api(path:string, key:string, token:string, body?:object) {
  return fetch(url+path,{
    method:body?'POST':'GET',
    headers:{apikey:key,Authorization:'Bearer '+token,'Content-Type':'application/json'},
    body:body?JSON.stringify(body):undefined
  });
}
Deno.serve(async (req:Request)=>{
  if(req.method==='OPTIONS') return new Response(null,{headers});
  if(req.method!=='POST') return fail('method',405);
  try {
    const {action,username,password,email=''}=await req.json();
    if(action==='ready'){
      const db=await api('/rest/v1/rpc/lernova_identity',secret,secret,{handle:''});
      return reply({ready:db.ok});
    }
    if(typeof username!=='string'||!/^[a-zA-Z0-9._-]{3,30}$/.test(username)||
       typeof password!=='string'||!password||password.length>4096) return fail('invalid_credentials',400);
    if(action==='login'){
      const lookup=await api('/rest/v1/rpc/lernova_identity',secret,secret,{handle:username});
      if(!lookup.ok) return fail('unavailable',503);
      const address=await lookup.json();
      const session=await api('/auth/v1/token?grant_type=password',anon,anon,{
        email:address||crypto.randomUUID()+'@accounts.invalid',password
      });
      if(session.status===429) return fail('rate_limit',429);
      if(!session.ok||!address) return fail('invalid_credentials',400);
      const {access_token,refresh_token,expires_in,expires_at,user}=await session.json();
      return reply({access_token,refresh_token,expires_in,expires_at,user:{id:user.id,email:user.email}});
    }
    if(action!=='create') return fail('invalid_action',400);
    const token=req.headers.get('Authorization')?.match(/^Bearer (\S+)$/i)?.[1];
    if(!token) return fail('unauthorized',401);
    const caller=await api('/auth/v1/user',anon,token);
    if(!caller.ok) return fail('unauthorized',401);
    const {id}=await caller.json();
    const check=await api('/rest/v1/profiles?select=role&id=eq.'+encodeURIComponent(id),secret,secret);
    if(!id||!check.ok||(await check.json())[0]?.role!=='admin') return fail('forbidden',403);
    if(typeof email!=='string'||(email&&(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||/@accounts\.invalid$/i.test(email)))||
       password.length<12) return fail('invalid_input',422);
    const exists=await api('/rest/v1/rpc/lernova_identity',secret,secret,{handle:username});
    if(!exists.ok) return fail('unavailable',503);
    if(await exists.json()) return fail('taken',409);
    const created=await api('/auth/v1/admin/users',secret,secret,{
      email:email||crypto.randomUUID()+'@accounts.invalid',email_confirm:true,password,
      app_metadata:{lernova_provisioned:true},
      user_metadata:{username,first_name:username,last_name:'',student_id:''}
    });
    if(!created.ok) return fail('creation_failed',created.status===422?422:502);
    const student=await created.json();
    const result=await api('/rest/v1/profiles?select=username,approved,role&id=eq.'+encodeURIComponent(student.id),secret,secret);
    const p=result.ok&&(await result.json())[0];
    if(!p?.approved||p.role!=='student'||p.username.toLowerCase()!==username.toLowerCase())
      return fail('check_profile',500);
    return reply({created:true},201);
  } catch {return fail('unavailable',503);}
});
