import{test, expect} from '@playwright/test';
import UsuariosApi from "../../services/usuarios.api";
import { gerarUsuario } from "../../utils/faker";
import { log } from 'node:console';

test.describe.serial('CRUD Usuários API', () =>{
    let usuarioApi; 
    let userId; 
    const payload = gerarUsuario()
    test.beforeEach(async ({request}) => { 
        usuarioApi = new UsuariosApi(request)
    })

    test('METODO POST', async() => { 
        const res = await usuarioApi.criarUsuario(payload)
        const body = await res.json()

        userId = body._id
        console.log('POST', userId)
        
        expect(res.status()).toBe(201)
    })

    test('GET', async () => { 
        console.log('GET', userId)
        const res = await usuarioApi.buscarUsuarioPorId(userId)
        expect(res.status()).toBe(200)
    })
    test('DELETE', async () => { 
        console.log('DELETE', userId)
        const res = await usuarioApi.deleteUsers(userId)
        expect(res.status()).toBe(200)
    })
}) 