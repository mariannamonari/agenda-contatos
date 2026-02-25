import Contato from "../model/Contato.js";
import { type Request, type Response } from "express";

class ContatoController extends Contato {
    static async todos(req: Request, res: Response): Promise<Response> {
        try {
            const listaDeContatos = await Contato.listarContatos() ?? [];
            return res.status(200).json(listaDeContatos);

        } catch (error) {
            console.error(`Erro no modelo. ${error}`)
            return res.status(500).json({ message: 'Nao foi possivel obter de contatos' });
        }
    }
    
    }


export default ContatoController;