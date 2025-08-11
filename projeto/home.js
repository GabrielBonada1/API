// -------- Busca CEP (ViaCEP) --------
const btnBuscarCEP = document.getElementById('btnBuscarCEP');
btnBuscarCEP.addEventListener('click', buscarCEP);

function buscarCEP() {
    const cep = document.getElementById('cepInput').value.trim();

    // Validação simples de CEP: 8 dígitos numéricos
    if (!/^\d{8}$/.test(cep)) {
        alert('Por favor, digite um CEP válido com 8 números.');
        return;
    }

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(response => response.json())
        .then(data => {
            if (data.erro) {
                alert('CEP não encontrado.');
                limparCamposCEP();
                document.getElementById('textoCEP').textContent = 'CEP inválido.';
            } else {
                document.getElementById('rua').value = data.logradouro;
                document.getElementById('bairro').value = data.bairro;
                document.getElementById('cidade').value = data.localidade;
                document.getElementById('uf').value = data.uf;
                document.getElementById('ibge').value = data.ibge;
                document.getElementById('textoCEP').innerHTML =
                    `Logradouro: ${data.logradouro}<br> Cidade: ${data.localidade}<br> Estado: ${data.uf}`;
            }
        })
        .catch(() => {
            alert('Erro ao buscar CEP.');
        });
}

function limparCamposCEP() {
    ['rua', 'bairro', 'cidade', 'uf', 'ibge'].forEach(id => {
        document.getElementById(id).value = '';
    });
    document.getElementById('textoCEP').textContent = '';
}

// -------- Buscar Usuário (JSONPlaceholder) --------
const btnBuscarUsuario = document.getElementById('btnBuscarUsuario');
btnBuscarUsuario.addEventListener('click', buscarUsuario);

function buscarUsuario() {
    const nome = document.getElementById('nomeUsuarioInput').value.trim().toLowerCase();
    if (!nome) {
        alert('Por favor, digite um nome.');
        return;
    }

    fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => response.json())
        .then(users => {
            const usuario = users.find(u => u.name.toLowerCase().includes(nome));
            if (usuario) {
                alert(`Usuário encontrado:\n${JSON.stringify(usuario, null, 2)}`);
                console.log('Nome:', usuario.name);
                console.log('Email:', usuario.email);
                console.log('Empresa:', usuario.company.name);
            } else {
                alert('Usuário não encontrado.');
                console.log('Nenhum usuário com esse nome.');
            }
        })
        .catch(() => {
            alert('Erro ao buscar usuário.');
        });
}

// -------- Imagem Aleatória de Gato --------
const btnBuscarGato = document.getElementById('btnBuscarGato');
const imgGato = document.getElementById('imagemGato');

btnBuscarGato.addEventListener('click', () => {
    fetch('https://api.thecatapi.com/v1/images/search')
        .then(res => res.json())
        .then(data => {
            imgGato.src = data[0].url;
            imgGato.alt = 'Imagem de gato';
        })
        .catch(() => alert('Não foi possível buscar a imagem do gato.'));
});

// -------- Imagem Aleatória de Cachorro --------
const btnBuscarCachorro = document.getElementById('btnBuscarCachorro');
const imgCachorro = document.getElementById('imagemCachorro');

btnBuscarCachorro.addEventListener('click', () => {
    fetch('https://api.thedogapi.com/v1/images/search')
        .then(res => res.json())
        .then(data => {
            imgCachorro.src = data[0].url;
            imgCachorro.alt = 'Imagem de cachorro';
        })
        .catch(() => alert('Não foi possível buscar a imagem do cachorro.'));
});

// -------- Conselho do Dia --------
const btnBuscarConselho = document.getElementById('btnBuscarConselho');
const paragrafoConselho = document.getElementById('paragrafoConselho');

btnBuscarConselho.addEventListener('click', () => {
    fetch('https://api.adviceslip.com/advice')
        .then(res => res.json())
        .then(data => {
            paragrafoConselho.textContent = `"${data.slip.advice}"`;
        })
        .catch(() => {
            paragrafoConselho.textContent = 'Não foi possível carregar o conselho.';
        });
});

// -------- Estimador de Idade pelo Nome (Agify) --------
const btnBuscarIdade = document.getElementById('btnBuscarIdade');
const inputNomeIdade = document.getElementById('nomeIdadeInput');
const resultadoIdade = document.getElementById('resultadoIdade');

btnBuscarIdade.addEventListener('click', () => {
    const nome = inputNomeIdade.value.trim();
    if (!nome) {
        resultadoIdade.textContent = 'Por favor, digite um nome.';
        return;
    }
    resultadoIdade.textContent = 'Buscando...';

    fetch(`https://api.agify.io?name=${encodeURIComponent(nome)}`)
        .then(res => res.json())
        .then(data => {
            if (data.age !== null) {
                resultadoIdade.textContent = `A idade estimada para o nome "${data.name}" é ${data.age} anos.`;
            } else {
                resultadoIdade.textContent = 'Não foi possível estimar a idade para esse nome.';
            }
        })
        .catch(() => {
            resultadoIdade.textContent = 'Erro ao consultar a idade.';
        });
});

// -------- Consultar Clima Atual (OpenWeatherMap) --------
const btnBuscarClima = document.getElementById('btnBuscarClima');
const inputCidade = document.getElementById('cidadeInput');
const resultadoClima = document.getElementById('resultadoClima');

btnBuscarClima.addEventListener('click', () => {
    const cidade = inputCidade.value.trim();
    if (!cidade) {
        resultadoClima.textContent = 'Por favor, digite uma cidade.';
        return;
    }
    resultadoClima.textContent = 'Carregando...';

    const apiKey = 'SUA_API_KEY_AQUI'; // <-- coloque sua chave aqui!

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cidade)}&appid=${apiKey}&units=metric&lang=pt_br`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Cidade não encontrada');
            }
            return response.json();
        })
        .then(data => {
            resultadoClima.innerHTML = `
                <h2>Clima em ${data.name}, ${data.sys.country}</h2>
                <p><strong>Temperatura:</strong> ${data.main.temp} °C</p>
                <p><strong>Descrição:</strong> ${data.weather[0].description}</p>
                <p><strong>Humidade:</strong> ${data.main.humidity}%</p>
                <p><strong>Vento:</strong> ${data.wind.speed} m/s</p>
            `;
        })
        .catch(error => {
            resultadoClima.textContent = error.message;
        });
});

// -------- Mostrar IP Público (ipify) --------
const btnBuscarIP = document.getElementById('btnBuscarIP');
const resultadoIP = document.getElementById('resultadoIP');

btnBuscarIP.addEventListener('click', () => {
    resultadoIP.textContent = 'Buscando seu IP...';

    fetch('https://api.ipify.org?format=json')
        .then(response => response.json())
        .then(data => {
            resultadoIP.textContent = `Seu IP público é: ${data.ip}`;
        })
        .catch(() => {
            resultadoIP.textContent = 'Não foi possível obter o IP.';
        });
});
