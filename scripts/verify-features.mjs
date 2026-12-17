import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {createEmailPayload,sendEmail} from '../dist/email-service.js';
import {emailConfig} from '../dist/email-config.js';
const fields={name:'Test visitor',email:'visitor@example.com',subject:'A subject',message:'A message'};
assert(Object.values(emailConfig).every(Boolean),'Existing EmailJS public configuration is present');
const payload=createEmailPayload(fields,emailConfig);assert.equal(payload.template_params.title,fields.subject);assert.equal(payload.template_params.reply_to,fields.email);assert.equal(payload.template_params.message,fields.message);
assert.throws(()=>createEmailPayload({...fields,email:'bad'},emailConfig));
let requests=0;await sendEmail(fields,emailConfig,async(url,options)=>{requests++;assert.equal(url,'https://api.emailjs.com/api/v1.0/email/send');assert.equal(options.method,'POST');const body=JSON.parse(options.body);assert.equal(body.template_params.email,fields.email);return {ok:true};});assert.equal(requests,1);
await assert.rejects(sendEmail(fields,emailConfig,async()=>({ok:false})),/couldn’t be sent/);
const fixture=fs.mkdtempSync(path.join(os.tmpdir(),'stanley-blog-test-'));
try{fs.mkdirSync(path.join(fixture,'content/posts'),{recursive:true});fs.writeFileSync(path.join(fixture,'content/posts/a-test.md'),'---\ntitle: Test post\ndate: 2026-12-17\ndraft: false\n---\n\n## Heading\n\n[Safe](https://example.com) [Unsafe](javascript:alert(1))\n\n<script>alert(1)</script>');fs.writeFileSync(path.join(fixture,'content/posts/a-draft.md'),'---\ntitle: Private draft\ndate: 2026-12-17\ndraft: true\n---\n\nNot public.');execFileSync(process.execPath,[path.resolve('scripts/build-blog.mjs')],{cwd:fixture});const post=fs.readFileSync(path.join(fixture,'dist/blog/a-test/index.html'),'utf8');assert(post.includes('<h2>Heading</h2>'));assert(post.includes('href="https://example.com" target="_blank"'));assert(!post.includes('href="javascript:'));assert(!post.includes('<script>alert(1)</script>'));assert(!fs.existsSync(path.join(fixture,'dist/blog/a-draft')));assert(!fs.readFileSync(path.join(fixture,'dist/blog/index.html'),'utf8').includes('Private draft'));}finally{fs.rmSync(fixture,{recursive:true,force:true});}
const html=fs.readFileSync('dist/index.html','utf8');for(const anchor of html.matchAll(/<a\b[^>]*>/g))assert(anchor[0].includes('target="_blank"'),'Every content link opens a new tab');assert(!html.includes('mailto:'));assert.equal((html.match(/class="project-entry"/g)||[]).length,8);assert(html.includes('WiNGHacks'));assert(!/<h3>Revoco<\/h3>/.test(html));assert(!html.includes('Teamwork'));
console.log('Feature checks passed: contact payload/status with mocked transport (no email sent), blog publishing/drafts/safe links, expandable projects and new-tab links.');
