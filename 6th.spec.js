const{test,expect}=require('@playwright/test');

const path=require('path');
const fs=require('fs');
test('student assignment upload and material download', async ({page})=>{
    await page.goto('http://the-internet.herokuapp.com/upload',{
        waitUntil: 'networkidle'
    });
    await page.waitForTimeout(4000);
    console.log('student assignment protal opened successfully');
    const filePath=path.join(__dirname,'..','assignment.pdf');
    fs.writeFileSync(filePath,'my web automation assignment');
    await page.locator('#file-upload').setInputFiles(filePath);
    await page.waitForTimeout(4000);
console.log('assignment selected');
await page.locator('#file-submit').click();
await page.waitForTimeout(4000);
await expect(page.locator('h3')).toHaveText('Assignment.pdf');
console.log('assignment uploaded successfully');
await page.goto("http://the-internet.herokuapp.com/download",);
await page.waitForTimeout(4000);
console.log('student material page opened successfully');
const dowloadpromise=page.waitForEvent('download');
await page.getbytext('some-file.txt'),{exact:true}.click();
const download=await dowloadpromise;
await page.waitForTimeout(4000);
const downloadPath=path.join(__dirname,'..','downloads',);
fs.mkdirSync(downloadPath,{recursive:true});
const filename =download.suggestedFilename();
const savedFilePath=path.join(downloadPath,filename);
await download.saveAs(savedFilePath);
expect(fs.existsSync(savedFilePath)).toBeTruthy();
expect(fsstatSync(savedFilePath).size).toBeGreaterThan(0);
console.log('student material downloaded successfully');
console.log('downloaded file:', filename);
await page.waitForTimeout(4000);
});