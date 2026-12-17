export function createEmailPayload(fields,config){
 const name=fields.name.trim(),email=fields.email.trim(),title=fields.subject.trim(),message=fields.message.trim();
 if(!name||!title||!message||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))throw new Error('Complete your name, email, subject, and message.');
 if(name.length>100||email.length>254||title.length>150||message.length>5000)throw new Error('One of the fields is too long. Please shorten it.');
 return {service_id:config.serviceId,template_id:config.templateId,user_id:config.publicKey,template_params:{name,email,title,subject:title,message,from_name:name,from_email:email,reply_to:email,time:new Date().toISOString()}};
}
export async function sendEmail(fields,config,transport=fetch){const payload=createEmailPayload(fields,config);const response=await transport('https://api.emailjs.com/api/v1.0/email/send',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(20000)});if(!response.ok)throw new Error('Your message couldn’t be sent. Please try again, or copy my email address below.');return true;}
