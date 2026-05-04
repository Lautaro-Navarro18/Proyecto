const express = require('express')
const server = express()
const PORT = 3000


server.use(express.json())
//Realizar una API que pueda hacer operaciones CRUD sobre la siguiente lista de usuarios:
const users = [
    {
        id: 1,
        firstname: 'Marcos',
        lastname: 'Costa',
        isActive: true,
        age: 25,
        hobbis: ["Karate", "Scout", "Pesca", "Escalada"],
        inventario: []
    },
    {
        id: 2,
        firstname: 'Elena',
        lastname: 'Zamora',
        isActive: true,
        age: 32,
        hobbis: ["Lectura", "Yoga", "Fotografía"]
    },
    {
        id: 3,
        firstname: 'Julián',
        lastname: 'Ríos',
        isActive: false,
        age: 19,
        hobbis: ["Gaming", "Ajedrez", "Ciclismo"]
    },
    {
        id: 4,
        firstname: 'Sofía',
        lastname: 'Méndez',
        isActive: true,
        age: 28,
        hobbis: ["Cocina", "Pintura", "Tenis"]
    },
    {
        id: 5,
        firstname: 'Ricardo',
        lastname: 'Gómez',
        isActive: false,
        age: 45,
        hobbis: ["Carpintería", "Jardinería", "Viajes"]
    }
];
const baul = [
    {
        id: 1,
        nombre: "pelota",
        cantidad: 6
    },
    {
        id: 2,
        nombre: "yoyo",
        cantidad: 23
    }
]

//debera tener un GET que obtenga a todos los usuarios, un GET por ID para obtener un usuario por ID, un POST para crear un nuevo usuarios (como es de forma logica mostrar la lista completa con el nuevo usuarios), PATCH para modificar parcialmente un usuario (deberan mostrar el usuario una vez fue modificado), PUT para modificar de forma completa un usuario (lo mismo que el patch deben mostrar el usuaro modificado) y DELETE debera eliminar un usuario de lalista y mostrar nuevamente la lista ya con el usuario eliminado
/*
server.get('/users', (req, res) => {
    var isActiveUsers = []

    for (let i = 0; i < users.length; i++) {
        if (users[i].isActive) {
            isActiveUsers.push(users[i])
        }
    }
    res.status(200).json(isActiveUsers)
})
server.get('/users/:id', (req, res) => {

    const newId = Number(req.params.id)
    var user = {}
    //const { id } = req.params
    for (let i = 0; i < users.length; i++) {
        if (users[i].id === newId) {
            user = users[i]
        }
    }
    res.status(200).json(user)
})
server.post('/users', (req, res) => {
    //   {
    //         id: 1,
    //         firstname: 'Marcos',
    //         lastname: 'Costa',
    //         isActive: true,
    //         age: 25,
    //         hobbis: ["Karate", "Scout", "Pesca", "Escalada"]
    //     },


    const { firstname, lastname, age, isActive, hobbis } = req.body
    // const firstname = req.body.firstname
    // const lastname = req.body.lastname
    // const isActive = req.body.isActive
    // const age = req.body.age
    // const hobbis = req.body.hobbis
    var newId = users[0].id

    for (let i = 0; i < users.length; i++) {
        if (users[i].id > newId) {
            newId = users[i].id
        }
    }

    const newUser = {
        id: newId + 1,
        firstname,
        lastname,
        age,
        isActive,
        hobbis
    }
    users.push(newUser)
    res.status(201).json({ message: `Usuario creado con exito, su ID es: ${newId + 1}` })

})
server.put('/users/:id', (req, res) => {
    const { id } = req.params
    const { firstname, lastname, age, isActive, hobbis } = req.body
    var user = {}
    var index = 0
    for (let i = 0; i < users.length; i++) {
        if (users[i].id === Number(id)) {
            user = users[i]
            index = i
        }
    }
    user.firstname = firstname
    user.lastname = lastname
    user.age = age
    user.isActive = isActive
    user.hobbis = hobbis

    users[index] = user

    res.status(200).json(users[index])
})
server.patch('/users/:id', (req, res) => {
    const { id } = req.params
    // const { firstname, lastname, age, isActive, hobbis } = req.body
    var user = {}
    var index = 0
    for (let i = 0; i < users.length; i++) {
        if (users[i].id === Number(id)) {
            user = users[i]
            index = i
        }
    }
    user.firstname = req.body.firstname ? req.body.firstname : user.firstname
    user.lastname = req.body.lastname ? req.body.lastname : user.lastname
    user.age = req.body.age ? req.body.age : user.age
    user.isActive = req.body.isActive ? req.body.isActive : user.isActive
    user.hobbis = req.body.hobbis ? req.body.hobbis : user.hobbis

    users[index] = user

    res.status(200).json(users[index])
})
server.delete('/users/:id', (req, res) => {

    const newId = Number(req.params.id)
    var user = {}
    var index = 0
    //const { id } = req.params
    for (let i = 0; i < users.length; i++) {
        if (users[i].id === newId) {
            user = users[i]
            index = i
        }
    }
    user.isActive = false
    users[index] = user
    res.status(200).json({ message: `Usuario ${user.firstname} con ID: ${user.id} eliminado con exito` })
})
*/

const eliminados = []

//Eliminar un hobbi de un usuario en especifico y ese hobbi guardarlo en una lista de eliminados con el siguiente formato → [{idUser: 1, hobbiEliminado: ['Karate']}]

server.delete('/borrar', (req, res) => {
    const newId = req.body.id
    const hobbi = req.body.hobbi
    let hobbiE = null
    for (let i = 0; i < users.length; i++) {
        if (users[i].id === newId) {
            for (let j = 0; j < users[i].hobbis.length; j++) {
                if (users[i].hobbis[j] === hobbi) {
                    hobbiE = hobbi
                    users[i].hobbis.splice(j, 1)
                }
            }
        }
    }
    eliminados.push({
        idUser: newId,
        hobbiEliminado: [hobbiE]
    })
    res.status(200).json(eliminados)
})


//crear un enpoint que permita a un usuario retirar cosas del baul, y guardarlas en su inventario, al retirar algo dle abul debe bajar
// su cantidad y debe agregarse en la lista del inventario de la misma forma que se ecuentra en la lista del baul
// o sea → {id: 1, nombre: "pelota", cantidad 1}


// ordenar todos los usuarios de mayor a menor y mostrarlos SEGUN SU EDAD, tambien debera mostra r
// una cantidad especifica la cual llegara por QUERY en base a la cantidad mostrar los usuarios

//crear un enpoint que permita mostrarme a todos los usuarios que tengan X cantidad e hobbies, ese X numero lo deben recibir por query

// crear array de productos tiene que tener [id, nombre, preecio]
// el array de usuarios debe tener un saldo a partir de ahora 👀
// un usuario debe comprar un objeto, si no le alcanza el saldo, no lo puede comprar
// si si le alcanza, le restas el saldo del usuario por el precio del producto

server.put('/baul', (req, res) => {
    const objectId = req.body.objectId
    const userId = req.body.userId
    const cantidad = req.body.cuantos
    let object = null
    for (let i = 0; i < baul.length; i++) {
        if(baul[i].id === objectId){
            baul[i].cantidad -= cantidad
            object = {
                id: baul[i].id,
                nombre: baul[i].nombre,
                cantidad: cantidad
            }
        }
    }
    for (let j = 0; j < users.length; j++) {
        if(users[j].id === userId){
            users[j].inventario.push(object)
        }
    }
    res.status(200).json(users[userId -1])
})





/*
🧪 Ejercicio 1 — Transferencia con comisión


Crear un endpoint que permita transferir dinero de un usuario a otro.


Condiciones:


El emisor se pasa por params
El receptor por body (alias)
El monto por body
Cada transferencia tiene una comisión del 10%
El emisor debe pagar monto + comisión
El receptor recibe solo el monto (sin comisión)
No se puede transferir si no alcanza el saldo
No se puede transferir a sí mismo


Respuesta:


mostrar ambos usuarios actualizados
*/

server.patch('/transferir/:id', (req, res) => {
    const emisorId = parseInt(req.params.id)
    const alias = req.body.alias
    const monto = req.body.monto

    let emisor = null
    let receptor = null

    // buscar usuarios
    for (let i = 0; i < users.length; i++) {
        if (users[i].id === emisorId) {
            emisor = users[i]
        }
        if (users[i].alias === alias) {
            receptor = users[i]
        }
    }

    // no transferirse a sí mismo
    if (emisor === receptor) {
        return res.status(400).json({ error: "No podés transferirte a vos mismo" })
    }

    const comision = monto * 0.10
    const total = monto + comision

    if (emisor.saldo < total) {
        return res.status(400).json({ error: "Saldo insuficiente" })
    }

    emisor.saldo -= total
    receptor.saldo += monto

    res.json({ emisor, receptor })
})

/*
PATCH http://localhost:3000/transferir/1

{
  "alias": "elena123",
  "monto": 1000
}
*/

/*
🧪 Ejercicio 2 — Inventario acumulativo


Un usuario puede recibir objetos de un “depósito”.


Condiciones:


El usuario tiene un array inventario
El depósito tiene objetos con {id, nombre, cantidad}
Cuando el usuario recibe un objeto:
si ya lo tiene → aumentar cantidad
si no lo tiene → agregarlo con cantidad 1
El depósito debe disminuir su cantidad
No se puede retirar si no hay stock


Respuesta:


devolver inventario del usuario actualizado
*/

server.patch('/deposito', (req, res) => {
    const userId = req.body.userId
    const objectId = req.body.objectId

    let user = null
    let objeto = null

    // buscar user
    for (let i = 0; i < users.length; i++) {
        if (users[i].id === userId) {
            user = users[i]
        }
    }

    // buscar objeto en depósito
    for (let i = 0; i < deposito.length; i++) {
        if (deposito[i].id === objectId) {
            if (deposito[i].cantidad > 0) {
                deposito[i].cantidad--
                objeto = deposito[i]
            }
        }
    }

    if (!user.inventario) {
        user.inventario = []
    }

    let existe = false

    for (let i = 0; i < user.inventario.length; i++) {
        if (user.inventario[i].id === objectId) {
            user.inventario[i].cantidad++
            existe = true
        }
    }

    if (!existe) {
        user.inventario.push({
            id: objeto.id,
            nombre: objeto.nombre,
            cantidad: 1
        })
    }

    res.json(user.inventario)
})

/*
PATCH http://localhost:3000/deposito

{
  "userId": 1,
  "objectId": 2
}
*/

/*
🧪 Ejercicio 3 — Búsqueda combinada


Crear un endpoint que permita buscar usuarios que cumplan TODAS estas condiciones:


activo (isActive = true)
edad mayor a un valor enviado por query
que tenga un hobby específico enviado por query


Respuesta:


devolver solo:
{ firstname, lastname }
*/

server.get('/usuarios', (req, res) => {
    const edadMin = parseInt(req.query.edad)
    const hobbi = req.query.hobbi

    const resultado = []

    for (let i = 0; i < users.length; i++) {
        if (users[i].isActive === true && users[i].age > edadMin) {

            for (let j = 0; j < users[i].hobbis.length; j++) {
                if (users[i].hobbis[j] === hobbi) {
                    resultado.push({
                        firstname: users[i].firstname,
                        lastname: users[i].lastname
                    })
                }
            }

        }
    }

    res.json(resultado)
})

/*
GET http://localhost:3000/usuarios?edad=20&hobbi=Karate
*/ 

/*
🧪 Ejercicio 4 — Compra múltiple


Un usuario puede comprar varios productos en una sola operación.


Condiciones:


el usuario se pasa por params
los productos se pasan por body (array de IDs)
calcular el total de la compra
verificar saldo antes de comprar
restar stock de cada producto
agregar productos al inventario del usuario (con cantidad)


Reglas:


si uno de los productos no existe → cancelar todo
si uno no tiene stock → cancelar todo
si no alcanza el saldo → cancelar todo


Respuesta:


usuario actualizado
*/

server.patch('/comprar/:id', (req, res) => {
    const userId = parseInt(req.params.id)
    const productosIds = req.body.productos

    let user = null

    for (let i = 0; i < users.length; i++) {
        if (users[i].id === userId) {
            user = users[i]
        }
    }

    let total = 0
    let productosComprados = []

    // validar todo primero
    for (let i = 0; i < productosIds.length; i++) {
        let encontrado = false

        for (let j = 0; j < productos.length; j++) {
            if (productos[j].id === productosIds[i]) {

                if (productos[j].stock <= 0) {
                    return res.status(400).json({ error: "Sin stock" })
                }

                total += productos[j].precio
                productosComprados.push(productos[j])
                encontrado = true
            }
        }

        if (!encontrado) {
            return res.status(400).json({ error: "Producto no existe" })
        }
    }

    if (user.saldo < total) {
        return res.status(400).json({ error: "Saldo insuficiente" })
    }

    // aplicar cambios
    user.saldo -= total

    if (!user.inventario) {
        user.inventario = []
    }

    for (let i = 0; i < productosComprados.length; i++) {

        productosComprados[i].stock--

        let existe = false

        for (let j = 0; j < user.inventario.length; j++) {
            if (user.inventario[j].id === productosComprados[i].id) {
                user.inventario[j].cantidad++
                existe = true
            }
        }

        if (!existe) {
            user.inventario.push({
                id: productosComprados[i].id,
                nombre: productosComprados[i].nombre,
                cantidad: 1
            })
        }
    }

    res.json(user)
})

/*
PATCH http://localhost:3000/comprar/1

{
  "productos": [1, 2, 3]
}
*/

/*
Crear un endpoint que permita agregar un nuevo usuario.

Condiciones:

Se recibe por body: firstname, lastname, age
El id se genera automáticamente
El usuario arranca con:
isActive: true
inventario: []

*/

server.post('/users', (req, res) => {
    const firstname = req.body.firstname
    const lastname = req.body.lastname
    const age = req.body.age

    const newUser = {
        id: users.length + 1,
        firstname: firstname,
        lastname: lastname,
        age: age,
        isActive: true,
        inventario: []
    }

    users.push(newUser)

    res.status(201).json(newUser)
})

/*
POST http://localhost:3000/users

{
  "firstname": "Juan",
  "lastname": "Perez",
  "age": 30
}
*/
/*

Crear un endpoint que permita reemplazar completamente un usuario.

Condiciones:

El id viene por params
Se reemplazan TODOS los datos
Si no existe → error

*/
server.put('/users/:id', (req, res) => {
    const id = parseInt(req.params.id)

    for (let i = 0; i < users.length; i++) {
        if (users[i].id === id) {

            users[i] = {
                id: id,
                firstname: req.body.firstname,
                lastname: req.body.lastname,
                age: req.body.age,
                isActive: req.body.isActive,
                inventario: req.body.inventario || []
            }

            return res.json(users[i])
        }
    }

    res.status(404).json({ error: "Usuario no encontrado" })
})
/*

PUT http://localhost:3000/users/1

{
  "firstname": "Nuevo",
  "lastname": "Nombre",
  "age": 40,
  "isActive": false,
  "inventario": []
}

*/
/* 

Crear un endpoint que permita eliminar un usuario por id.

Condiciones:

El id viene por params
Debe eliminarse del array
Si no existe → error
*/
server.delete('/users/:id', (req, res) => {
    const id = parseInt(req.params.id)

    for (let i = 0; i < users.length; i++) {
        if (users[i].id === id) {

            const eliminado = users[i]

            users.splice(i, 1)

            return res.json(eliminado)
        }
    }

    res.status(404).json({ error: "Usuario no encontrado" })
})
/* 
DELETE http://localhost:3000/users/1
*/
server.listen(PORT, () => {
    console.log("El server esta ON");

})