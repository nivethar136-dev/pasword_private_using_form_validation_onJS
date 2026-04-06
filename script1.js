let nameEl=document.getElementById('name')
let ageEL=document.getElementById('age')
let emailEl=document.getElementById('email')
let passwodEl=document.getElementById('password')

class Login{
    static registerArrDetails=[];
    #password

    constructor (name,age,email,password){
        this.name=name
        this.age=age
        this.email=email
        this.#password=password
    }

    set password(pwd){
        // console.log(pwd.length<6,pwd);
        
        if(pwd.length<6){
            window.alert("password lenght atleast must be 6 characters")
            return
        }

        this.#password=pwd

        let arr={name:this.name,age:this.age,email:this.email, passwod: this.#password}
        Login.registerArrDetails.push(arr)

        nameEl.value=''
        ageEL.value=''
        emailEl.value=''
        passwodEl.value=''
    }

    get password(){
        return this.#password
    }
}

function onSubmit() {
    let p1=new Login(nameEl.value,ageEL.value,emailEl.value)
    p1.password = passwodEl.value

    console.log(  'ffffff',Login.registerArrDetails);
}