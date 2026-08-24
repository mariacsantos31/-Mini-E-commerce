// Conectar com API utilizando FETCH 
fetch('produtos.json').then(resposta => resposta.json()).then(corpo => { 
    console.log(corpo) 
 
    document.getElementById('image').innerHTML = corpo.image 
    document.getElementById('nome').innerHTML = "Nome: " + corpo.name 
    document.getElementById('maquiagem').innerHTML = "Produto: " + corpo.makeup  
    document.getElementById('marca').innerHTML = "Marca: " + corpo.brand 
    document.getElementById('preco').innerHTML = "Preço: " + corpo.price 
    document.getElementById('descricao').innerHTML = "Descrição: " + corpo.description  
 
    document.getElementById('bt1').onclick = function() { 
        alert("Você comprou o produto: " + corpo.name); 
    }; 
 
    document.getElementById('image2').innerHTML = corpo.image2 
    document.getElementById('nome2').innerHTML = "Nome: " + corpo.name2 
    document.getElementById('maquiagem2').innerHTML = "Produto: " + corpo.makeup2  
    document.getElementById('marca2').innerHTML = "Marca: " + corpo.brand2 
    document.getElementById('preco2').innerHTML = "Preço: " + corpo.price2 
    document.getElementById('descricao2').innerHTML = "Descrição: " + corpo.description2 
 
    document.getElementById('bt2').onclick = function() { 
        alert("Você comprou o produto: " + corpo.name2); 
    }; 
 
    document.getElementById('image3').innerHTML = corpo.image3 
    document.getElementById('nome3').innerHTML = "Nome: " + corpo.name3 
    document.getElementById('maquiagem3').innerHTML = "Produto: " + corpo.makeup3  
    document.getElementById('marca3').innerHTML = "Marca: " + corpo.brand3 
    document.getElementById('preco3').innerHTML = "Preço: " + corpo.price3 
    document.getElementById('descricao3').innerHTML = "Descrição: " + corpo.description3 
 
    document.getElementById('bt3').onclick = function() { 
        alert("Você comprou o produto: " + corpo.name3); 
    }; 
 
    document.getElementById('image4').innerHTML = corpo.image4 
    document.getElementById('nome4').innerHTML = "Nome: " + corpo.name4 
    document.getElementById('maquiagem4').innerHTML = "Produto: " + corpo.makeup4  
    document.getElementById('marca4').innerHTML = "Marca: " + corpo.brand4 
    document.getElementById('preco4').innerHTML = "Preço: " + corpo.price4 
    document.getElementById('descricao4').innerHTML = "Descrição: " + corpo.description4 
 
    document.getElementById('bt4').onclick = function() { 
        alert("Você comprou o produto: " + corpo.name4); 
    };     
 
    document.getElementById('bt5').onclick = function() { 
        alert("Você comprou o produto: " + corpo.name5); 
    }; 
})