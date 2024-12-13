// console.log('Hello, World!');
let requrl = "https://api.github.com/users/lordprithwish";

let xhr = new XMLHttpRequest();
xhr.open('GET', requrl, true);
xhr.onreadystatechange = ()=>{
    if(xhr.readyState == 4 && xhr.status == 200){
        // let data = JSON.parse(xhr.responseText);
        // console.log(data);
        console.log(xhr.responseText);
    }
    console.log(xhr.readyState);
}
xhr.send();

