
const btn1 = document.getElementById("btn1");
btn1.addEventListener('click' , function()
            {
                let age = parseInt(prompt("Введите свой возраст" , "0"));
                if(age < 18)
                 {   
                let cf = confirm("Родители разрешили?");
                 
                if(cf)
                {
                    const correctpassword = "Даем добро";
                    let password = prompt("Введите пароль: " , "empty");
                    if(password == correctpassword)
                    {
                    alert("Добро пожаловать!");
                    }
                    else
                    {
                        alert("Пароль неверен!");
                    }

                }
                     else
                     {
                          alert("Доступ запрещен!");
                     }     
                }
                else
                {
                    alert("Добро пожаловать!");
                }
            })
