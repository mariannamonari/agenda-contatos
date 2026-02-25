import { DatabaseModel } from "./DatabaseModel.js";
//import { ContatoDTO } from "../interface/ContatoDTO.js";

const database = new DatabaseModel().pool;
class Contato {
    private idContato: number = 0;
    private nome: string;
    private telefone: string;
    private email: string;
    private endereco: string;
    private aniversario: Date;
    private situacao: boolean = true;

    constructor(
        _nome: string,
        _telefone?: string,
        _email?: string,
        _endereco?: string,
        _aniversario?: Date,
    ) {
        this.nome = _nome;
        this.telefone = _telefone || '';
        this.email = _email || '';
        this.endereco = _endereco || '';
        this.aniversario = _aniversario || new Date('1900-01-01');



    }
    public getIdContato(): number {
        return this.idContato;
    }
    public setIdContato(_idContato: number): void {
        this.idContato = _idContato;
    }
    public getNome(): string {
        return this.nome;
    }
    public setNome(_nome: string): void {
        this.nome = _nome;
    }
    public getTelefone(): string {
        return this.telefone;
    }
    public setTelefone(_telefone: string): void {
        this.telefone = _telefone;
    }
    public getEmail(): string {
        return this.email;
    }
    public setEmail(_email: string): void {
        this.email = _email;
    }
    public getEndereco(): string {
        return this.endereco;
    }
    public setEndereco(_endereco: string): void {
        this.endereco = _endereco;
    }
    public getAniversario(): Date {
        return this.aniversario;
    }
    public setAniversario(_aniversario: Date): void {
        this.aniversario = _aniversario;
    }
    public getSituacao(): boolean {
        return this.situacao;
    }
    public setSituacao(_situacao: boolean): void {
        this.situacao = _situacao;
    }

    static async listarContatos(): Promise<Array<Contato> | null> {
        try {
            let listaDeContatos: Array<Contato> = [];
            const querySelectContatos = `SELECT * FROM contatos WHERE situacao = TRUE;`;
            const respostaBD = await database.query(querySelectContatos);

            respostaBD.rows.forEach((contatoBD: any) => {
                const novoContato: Contato = new Contato(
                    contatoBD.nome,
                    // suporte a nomes de campo em diferentes estilos
                    contatoBD.telefone || contatoBD.telefone || '',
                    contatoBD.email || contatoBD.email || '',
                    contatoBD.endereco || contatoBD.endereco || '',
                    contatoBD.aniversario ? new Date(contatoBD.aniversario) : undefined,
                );

                // aceitar tanto idcontato quanto idContato dependendo do driver
                novoContato.setIdContato(contatoBD.idcontato || contatoBD.idContato || 0);
                novoContato.setSituacao(Boolean(contatoBD.situacao));

                listaDeContatos.push(novoContato);

            });

            return listaDeContatos;
        } catch (error) {
            console.log(`Erro na consulta com o banco de dados. ${error}`);
            return null;
        }

    }

    static async removerContato(idContato: number): Promise<boolean> {
        try {
            const query = `UPDATE contatos SET situacao = FALSE WHERE idcontato = $1`;
            const respostaBD = await database.query(query, [idContato]);

            if (!respostaBD || respostaBD.rowCount === 0) {
                return false;
            }

            return true;
        } catch (error) {
            console.log(`Erro ao remover contato. ${error}`);
            return false;
        }

    }

    }
export default Contato;