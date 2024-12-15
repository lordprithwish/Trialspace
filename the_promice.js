let timepass = () => {
    console.log('Timepass');
    for (let i = 0; i < 1000000000; i++) { }
}

const prom = new Promise((resolve, reject) => {
    // let error = true;  
    let error = false;
    if (!error) {
        timepass();
        resolve('Success');
    }
    else {
        reject('Failure was intentional');
    }
});

prom.then((value) => {
    console.log(value);
}).then(() => {
    console.log("then to then");
}).catch((error) => {
    console.error(error);
}).finally(() => {
    console.log("finally");
    console.log('Promise over-----------------');
});


const prom2 = new Promise((resolve, reject) => {
    // let error = true;  
    let error = false;
    if (!error) {
        timepass();
        timepass();
        resolve('Success');
    }
    else {
        reject('Failure was really intentional');
    }
});


let promexec = async () => {
    try {
        let result = await prom2;
        console.log(result);
    }
    catch (err) {
        console.error(err);
    }
    finally {
        console.log('async prom over-----------------');
    }
}


promexec();

console.log('End of script');