/// <reference types="cypress" />

import home_page_commands from '../support/home_page_commands'
import register_page_commands from '../support/register_page_commands'

describe('Interface Level', () => {

    beforeEach('Accessing the login screen',() => { //Acessando a tela de login
        cy.acessHomePageLogin()
        cy.intercept({
            method: 'POST',
            url: '/signin'
            },
            {id: 1000, nome: 'Usuário falso',token: 'Uma string muito grande que representa o token do usuário falso'}
        ).as('signin')

        cy.intercept({
            method: 'GET',
            url: '/saldo',
            },
            [
                {
                    conta_id: 999,
                    conta: 'Carteira',
                    saldo: '100.00'
                },
                {
                    conta_id: 9909,
                    conta: 'Banco',
                    saldo: '20000.00'
                }
            ]
        ).as('saldo')
        cy.LogandoApp()
        cy.resetApp()
    })
    
    it.only('Should create an account', () => { //Deve criar/inserir uma conta
        cy.menuSettings()
        cy.accountOption()
        cy.inputAccountName('Conta alterada')
        cy.btnSaveAccount()
        cy.message('Conta inserida com sucesso!')
    })

    it('Should edit an account', () => { //Deve alterar/editar uma conta existente
        cy.menuSettings()
        cy.accountOption()
        cy.inputAccountName('Conta alterada')
        cy.btnSaveAccount()
        cy.btnEdit()
        cy.updateAccountName('Conta alterada para teste')
        cy.btnSaveAccount()
        cy.message('Conta atualizada com sucesso!')
    })    

    it('Should not create an account with same name', () => { //Não deve criar uma conta com o mesmo nome (inserindo conta repetida)
        cy.menuSettings()
        cy.accountOption()
        cy.inputAccountName('Conta alterada')
        cy.btnSaveAccount()
        cy.message('Conta inserida com sucesso!')
        cy.inputAccountName('Conta alterada')
        cy.btnSaveAccount()
        cy.message('Erro: Error: Request failed with status code 400')
    })

   it('Should create a transaction', () => { //Deve criar/inserir uma movimentação, transação
        cy.menuSettings()
        cy.accountOption()
        cy.inputAccountName('Conta alterada')
        cy.btnSaveAccount()
        cy.message('Conta inserida com sucesso!')
        cy.createMovement()
        cy.inputMovementDetails('teste 1', '100', 'Interessado teste')
        cy.selectAccount('Conta alterada')
        cy.btnStatus()
        cy.btnSaveMovement()
        cy.message('Movimentação inserida com sucesso!') // 1° validação
        cy.linesLength() // 2° validação
   })

   it('Should get balance', () => { //Deve validar o saldo
        cy.menuSettings()
        cy.accountOption()
        cy.inputAccountName('Conta alterada')
        cy.btnSaveAccount()
        cy.message('Conta inserida com sucesso!')
        cy.createMovement()
        cy.inputMovementDetails('teste 1', '100', 'Interessado teste')
        cy.selectAccount('Conta alterada')
        cy.btnStatus()
        cy.btnSaveMovement()
        cy.message('Movimentação inserida com sucesso!') // 1° validação
        cy.linesLength() // 2° validação
        cy.acessHome()
        cy.getBalanceAccount('Conta alterada')
   })

   it('Should remove a transaction', () => { //Deve remover uma movimentação
        cy.menuSettings()
        cy.accountOption()
        cy.inputAccountName('Conta alterada')
        cy.btnSaveAccount()
        cy.message('Conta inserida com sucesso!')
        cy.createMovement()
        cy.inputMovementDetails('teste 1', '100', 'Interessado teste')
        cy.selectAccount('Conta alterada')
        cy.btnStatus()
        cy.btnSaveMovement()
        cy.message('Movimentação inserida com sucesso!') // 1° validação
        cy.linesLength() // 2° validação 
        cy.acessHome()
        cy.acessExtract()
        cy.removeMovement('teste 1')
        cy.message('Movimentação removida com sucesso!')
    })
})