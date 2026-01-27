/// <reference types="cypress" />

import home_page_commands from '../support/home_page_commands'
import register_page_commands from '../support/register_page_commands'
import buildRout from '../support/buildRout'

describe('Interface Level', () => {

    after(() => { //Limpando os dados após os testes
        cy.clearLocalStorage()
    })

    beforeEach('Accessing the login screen',() => { //Acessando a tela de login
        buildRout()
        cy.acessHomePageLogin()
        cy.LogandoApp()
        //cy.resetApp()
    })

    it('Should test the responsiveness', () => { //Deve testar a responsividade
        cy.validateResponsive()
    })
    
    it('Should create an account', () => { //Deve criar/inserir uma conta
        cy.intercept({
            method: "POST",
            url: "/contas"
        },
            {id: 3, nome: 'Conta de teste', visivel: true, usuario_id: 1}
        ).as('saveConta')

        cy.menuSettings()
        cy.accountOption()

        cy.intercept({
            method: "GET",
            url: "/contas"
        },
        [
            {id: 1, nome: 'Carteira', visivel: true, usuario_id: 1},
            {id: 2, nome: 'Banco', visivel: true, usuario_id: 1},
            {id: 3, nome: 'Conta de teste', visivel: true, usuario_id: 1},
        ]).as('contaSave')

        cy.inputAccountName('Conta de teste')
        cy.btnSaveAccount()
        cy.message('Conta inserida com sucesso!')
    })

    it('Should edit an account', () => { //Deve alterar/editar uma conta existente
        cy.intercept({
            method: "PUT",
            url: "/contas/1"
        },
            {id: 1, nome: 'Conta alterada', visivel: true, usuario_id: 1},
        ).as('contaPUT')

        cy.menuSettings()
        cy.accountOption()
        cy.btnEdit()
        cy.updateAccountName('Conta alterada')
        cy.btnSaveAccount()
        cy.message('Conta atualizada com sucesso!')
    })    

    it('Should not create an account with same name', () => { //Não deve criar uma conta com o mesmo nome (inserindo conta repetida)
        cy.intercept({
            method: "POST",
            url: "/contas"
        },
        {
            statusCode: 400,
            body: {"error":"Já existe uma conta com esse nome!"}
        }).as('saveContaMesmoNome')
        cy.menuSettings()
        cy.accountOption()
        cy.inputAccountName('Banco')
        cy.btnSaveAccount()
        cy.message('Erro: Error: Request failed with status code 400')
    })

   it('Should create a transaction', () => { //Deve criar/inserir uma movimentação, transação
        cy.intercept({
            method: "POST",
            url: "/contas"
        },
            {id: 3, nome: 'Conta de teste', visivel: true, usuario_id: 1}
        ).as('saveConta')
        cy.menuSettings()
        cy.accountOption()
        cy.inputAccountName('Conta de teste')
        cy.btnSaveAccount()
        cy.message('Conta inserida com sucesso!')
        cy.intercept({
            method: 'POST',
            url: '/transacoes',
        },
            {"id": 2419514,"descricao": "campo txt","envolvido": "campo xxx","observacao": null,"tipo": "REC","data_transacao": "2026-01-23T03:00:00.000Z","data_pagamento": "2026-01-23T03:00:00.000Z","valor": "232.00","status": false,"conta_id": 2580730,"usuario_id": 67261,"transferencia_id": null,"parcelamento_id": null}        
        ).as('postMovimentacao')   
        cy.createMovement()
        //cy.inputMovementDetails('teste 1', '100', 'Interessado teste')
        //cy.selectAccount('Conta de teste')
        cy.btnStatus()
        cy.btnSaveMovement()
        cy.message('Movimentação inserida com sucesso!') // 1° validação
        cy.linesLength() // 2° validação
   })

   it('Should get balance', () => { //Deve validar o saldo
        cy.intercept({
            method: "POST",
            url: "/contas"
        },
            {id: 3, nome: 'Conta de teste', visivel: true, usuario_id: 1}
        ).as('saveConta')
        cy.menuSettings()
        cy.accountOption()
        cy.intercept({
            method: "GET",
            url: "/contas"
        },
        [
            {id: 1, nome: 'Carteira', visivel: true, usuario_id: 1},
            {id: 2, nome: 'Banco', visivel: true, usuario_id: 1},
            {id: 3, nome: 'Conta de teste', visivel: true, usuario_id: 1},
        ]).as('contaSave')
        //cy.inputAccountName('Carteira')
        cy.btnSaveAccount()
        cy.message('Conta inserida com sucesso!')

        cy.intercept({
            method: 'POST',
            url: '/transacoes',
        },
            {"id": 2419514,"descricao": "campo txt","envolvido": "campo xxx","observacao": null,"tipo": "REC","data_transacao": "2026-01-23T03:00:00.000Z","data_pagamento": "2026-01-23T03:00:00.000Z","valor": "232.00","status": false,"conta_id": 2580730,"usuario_id": 67261,"transferencia_id": null,"parcelamento_id": null}        
        ).as('postMovimentacao')   
        cy.createMovement()
        //cy.inputMovementDetails('teste 1', '100', 'Interessado teste')
        //cy.selectAccount('Carteira')
        cy.btnStatus()
        cy.btnSaveMovement()
        cy.message('Movimentação inserida com sucesso!') // 1° validação
        cy.linesLength() // 2° validação
        cy.acessHome()
        cy.getBalanceAccount('Carteira')
   })

   it('Should remove a transaction', () => { //Deve remover uma movimentação
        cy.intercept({
            method: "POST",
            url: "/contas"
        },
            {id: 3, nome: 'Conta de teste', visivel: true, usuario_id: 1}
        ).as('saveConta')
        cy.menuSettings()
        cy.accountOption()
        cy.intercept({
            method: "GET",
            url: "/contas"
        },
        [
            {id: 1, nome: 'Carteira', visivel: true, usuario_id: 1},
            {id: 2, nome: 'Banco', visivel: true, usuario_id: 1},
            {id: 3, nome: 'Conta de teste', visivel: true, usuario_id: 1},
        ]).as('contaSave')
        //cy.inputAccountName('Carteira')
        cy.btnSaveAccount()
        cy.message('Conta inserida com sucesso!')
        cy.intercept({
            method: 'POST',
            url: '/transacoes',
        },
            {"id": 2419514,"descricao": "campo txt","envolvido": "campo xxx","observacao": null,"tipo": "REC","data_transacao": "2026-01-23T03:00:00.000Z","data_pagamento": "2026-01-23T03:00:00.000Z","valor": "232.00","status": false,"conta_id": 2580730,"usuario_id": 67261,"transferencia_id": null,"parcelamento_id": null}        
        ).as('postMovimentacao')   
        cy.createMovement()
        //cy.inputMovementDetails('teste 1', '100', 'Interessado teste')
        //cy.selectAccount('Carteira')
        cy.btnStatus()
        cy.btnSaveMovement()
        cy.message('Movimentação inserida com sucesso!') // 1° validação
        cy.linesLength() // 2° validação 
        cy.acessHome()
        cy.acessExtract()
        cy.intercept({
            method: 'DELETE',
            url: '/transacoes/**'
        },
        {
            statusCode: 204,
            body: {}
        }).as('deleteMovimentacao')
        cy.removeMovement('campo txt')
        cy.message('Movimentação removida com sucesso!')
    })

    it('Should validate data send to create an account', () => { //Deve validar campo nome para não aceitar valor vazio
        cy.intercept({
            method: "POST",
            url: "/contas"
        },
            {id: 3, nome: 'Conta de teste', visivel: true, usuario_id: 1},
        ).as('saveConta')

        cy.menuSettings()
        cy.accountOption()

        cy.intercept({
            method: "GET",
            url: "/contas"
        },
        [
            {id: 1, nome: 'Carteira', visivel: true, usuario_id: 1},
            {id: 2, nome: 'Banco', visivel: true, usuario_id: 1},
            {id: 3, nome: 'Conta de teste', visivel: true, usuario_id: 1},
        ]).as('contaSave')

        cy.inputAccountName('{CONTROL}')
        cy.btnSaveAccount()
        //cy.wait('@saveConta').then(res => console.log(res)) //Visualizando os dados enviados na criação da conta
        cy.wait('@saveConta').its('request.body.nome').should('not.be.empty') //Validação do campo nome para não aceitar valor vazio
        cy.message('Conta inserida com sucesso!')
    })

    it('Should test colors', () => { //Deve testar as cores
        cy.intercept({
        method: "GET",
        url: '/extrato/**'
        },
        [
            {"conta": "Conta para movimentacoes","id": 2419113,"descricao": "Receita paga","envolvido": "AAA","observacao": null,"tipo": "REC","data_transacao": "2026-01-21T03:00:00.000Z","data_pagamento": "2026-01-21T03:00:00.000Z","valor": "-1500.00","status": true,"conta_id": 2580732,"usuario_id": 67261,"transferencia_id": null,"parcelamento_id": null},
            {"conta": "Conta com movimentacao","id": 2419114,"descricao": "Receita pendente","envolvido": "BBB","observacao": null,"tipo": "REC","data_transacao": "2026-01-21T03:00:00.000Z","data_pagamento": "2026-01-21T03:00:00.000Z","valor": "-1500.00","status": false,"conta_id": 2580733,"usuario_id": 67261,"transferencia_id": null,"parcelamento_id": null},
            {"conta": "Conta para saldo","id": 2419115,"descricao": "Despesa paga","envolvido": "CCC","observacao": null,"tipo": "DESP","data_transacao": "2026-01-21T03:00:00.000Z","data_pagamento": "2026-01-21T03:00:00.000Z","valor": "3500.00","status": true,"conta_id": 2580734,"usuario_id": 67261,"transferencia_id": null,"parcelamento_id": null},
            {"conta": "Conta para saldo","id": 2419116,"descricao": "Despesa pendente","envolvido": "DDD","observacao": null,"tipo": "DESP","data_transacao": "2026-01-21T03:00:00.000Z","data_pagamento": "2026-01-21T03:00:00.000Z","valor": "-1000.00","status": false,"conta_id": 2580734,"usuario_id": 67261,"transferencia_id": null,"parcelamento_id": null},
        ]
        ).as('extrato')
        cy.acessHome()
        cy.acessExtract()
        cy.validateColors() //Validando as cores das movimentações no extrato  
    })

    
})

