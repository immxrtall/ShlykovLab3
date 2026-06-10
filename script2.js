const btn2 = document.getElementById("btn2");
btn2.addEventListener('click' , function()
                {
                    let size = prompt("Введите размер сетки:" , 8)
                    
                    for(var i = 1; i <= size; i++)
                    {
                        for(var j = 1; j < size; j++)
                        {
                            if(i % 2 != 0)
                          {

                            document.write("* ");
                          }
                            else
                          {
                            document.write("# ");
                          }
                        }
                        document.write("<br>");
                    }
                })