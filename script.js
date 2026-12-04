function caesarShift(text, shift){
  return text.split('').map(ch=>{
    if(ch>='a' && ch<='z') return String.fromCharCode((ch.charCodeAt(0)-97+shift+26)%26+97);
    if(ch>='A' && ch<='Z') return String.fromCharCode((ch.charCodeAt(0)-65+shift+26)%26+65);
    return ch;
  }).join('');
}

function runEncrypt(){
  let key = parseInt(document.getElementById('keyInput').value) || 3;
  let txt = document.getElementById('msgInput').value;
  document.getElementById('msgEncrypted').value = caesarShift(txt, key);
  document.getElementById('msgDecrypted').value = "";
}

function runDecrypt(){
  let key = parseInt(document.getElementById('keyInput').value) || 3;
  let txt = document.getElementById('msgEncrypted').value || document.getElementById('msgInput').value;
  document.getElementById('msgDecrypted').value = caesarShift(txt, -key);
}

function runClear(){
  document.getElementById('msgInput').value="";
  document.getElementById('msgEncrypted').value="";
  document.getElementById('msgDecrypted').value="";
}

function copyCode(){
  let v = document.getElementById('msgEncrypted').value;
  navigator.clipboard.writeText(v);
  alert("Na-copy na! Send mo na!");
}