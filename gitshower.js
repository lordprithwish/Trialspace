// console.log('Hello, World!');
let requrl = "https://api.github.com/users/lordprithwish";

let xhr = new XMLHttpRequest();
xhr.open('GET', requrl, true);

const addpic = (url, usrn) => {
    let img = document.createElement('img');
    img.alttext = "Profile Picture";
    img.src = url;
    document.body.appendChild(img);
    let br = document.createElement('br');
    document.body.appendChild(br);
    let name = document.createElement('h2');
    name.innerText = usrn;
    document.body.appendChild(name);
}

xhr.onreadystatechange = () => {
    if (xhr.readyState == 4 && xhr.status == 200) {
        let data = JSON.parse(xhr.responseText);
        console.log(data);
        // console.log(xhr.responseText);
        addpic(data.avatar_url, data.name);
    }
    console.log(xhr.readyState);
}
xhr.send();

