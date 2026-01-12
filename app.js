// let url = 'https://geo.api.gouv.fr/communes?codePostal='
// let codePostal = prompt("Saisir le code postal.")
// url += codePostal;

// let requete = new XMLHttpRequest();

// requete.open("GET", url) //ouvrir la requête
// requete.responseType = 'json' //format de données attendu
// requete.send()//envoie de la requête

// //charger la requête
// requete.onload = function(){
//     if(requete.readyState === XMLHttpRequest.DONE){ //on vérifie que l'état de la requête est terminé
//         if(requete.status === 200){ // requête bien exécutée
//             let res = requete.response
//             for(let data of res){ //recuperation des données
//                 console.log(`${data.nom.toUpperCase()} est une ville de ${data.population} habitants.`)
//             }
//         }else{
//             alert('Un problème est survenu')
//         }
//     }
// }

// console.log('########################################################')

// fetch(url)
//     .then(res => res.json()) //formater les données au format json
//     .then(data => { // recuperer les données
//         for (ville of data) {
//             console.log(`${ville.nom.toUpperCase()} est une ville de ${ville.population} habitants.`)
//         }
//     })
//     .catch((err) => { // gérer le cas d'erreur
//         alert('Un problème est survenu : ' + err)
//     })

const url = 'https://jsonplaceholder.typicode.com/posts/'
const newUser = {
    title: 'Mon post',
    body: 'Contenu',
    userId: 1
}

// For GET Method we don't need to specify Object in URL, because it's default method. 
// For PUT Method we have to add information like the ID of the row to modify
//For DELETE Method we must remove headers and data object(added with Post)

const clickHandle = async () => {
    try {
        const res = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newUser)
        })
        const data = await res.json()

        if (!res.ok) {    // Guard clause
            console.log(data.description)
            return
        }

        console.table(data)
    } catch (Error) {
        console.log(Error)
    }
}

const btn = document.querySelector('.btn')
btn.addEventListener('click', clickHandle)



/*
Error 500: server issue
Error 404: Page not found
code 200: request done
*/