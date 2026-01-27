const buildRout = () => {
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

    cy.intercept({
            method: "GET",
            url: "/contas"
        },
        [
            {id: 1, nome: 'Carteira', visivel: true, usuario_id: 1},
            {id: 2, nome: 'Banco', visivel: true, usuario_id: 1},
        ]).as('contas')

    cy.intercept({
        method: "GET",
        url: '/extrato/**'
    },
        [
            {"conta": "Conta para movimentacoes","id": 2419113,"descricao": "Movimentacao para exclusao","envolvido": "AAA","observacao": null,"tipo": "DESP","data_transacao": "2026-01-21T03:00:00.000Z","data_pagamento": "2026-01-21T03:00:00.000Z","valor": "-1500.00","status": true,"conta_id": 2580732,"usuario_id": 67261,"transferencia_id": null,"parcelamento_id": null},
            {"conta": "Conta com movimentacao","id": 2419114,"descricao": "Movimentacao de conta","envolvido": "BBB","observacao": null,"tipo": "DESP","data_transacao": "2026-01-21T03:00:00.000Z","data_pagamento": "2026-01-21T03:00:00.000Z","valor": "-1500.00","status": true,"conta_id": 2580733,"usuario_id": 67261,"transferencia_id": null,"parcelamento_id": null},
            {"conta": "Conta para saldo","id": 2419115,"descricao": "Movimentacao 1, calculo saldo","envolvido": "CCC","observacao": null,"tipo": "REC","data_transacao": "2026-01-21T03:00:00.000Z","data_pagamento": "2026-01-21T03:00:00.000Z","valor": "3500.00","status": false,"conta_id": 2580734,"usuario_id": 67261,"transferencia_id": null,"parcelamento_id": null},
            {"conta": "Conta para saldo","id": 2419116,"descricao": "Movimentacao 2, calculo saldo","envolvido": "DDD","observacao": null,"tipo": "DESP","data_transacao": "2026-01-21T03:00:00.000Z","data_pagamento": "2026-01-21T03:00:00.000Z","valor": "-1000.00","status": true,"conta_id": 2580734,"usuario_id": 67261,"transferencia_id": null,"parcelamento_id": null},
            {"conta": "Conta para saldo","id": 2419117,"descricao": "Movimentacao 3, calculo saldo","envolvido": "EEE","observacao": null,"tipo": "REC","data_transacao": "2026-01-21T03:00:00.000Z","data_pagamento": "2026-01-21T03:00:00.000Z","valor": "1534.00","status": true,"conta_id": 2580734,"usuario_id": 67261,"transferencia_id": null,"parcelamento_id": null},
            {"conta": "Conta para extrato","id": 2419118,"descricao": "Movimentacao para extrato","envolvido": "FFF","observacao": null,"tipo": "DESP","data_transacao": "2026-01-21T03:00:00.000Z","data_pagamento": "2026-01-21T03:00:00.000Z","valor": "-220.00","status": true,"conta_id": 2580735,"usuario_id": 67261,"transferencia_id": null,"parcelamento_id": null},
            {"conta": "Conta para alterar","id": 2419514,"descricao": "campo txt","envolvido": "campo xxx","observacao": null,"tipo": "REC","data_transacao": "2026-01-23T03:00:00.000Z","data_pagamento": "2026-01-23T03:00:00.000Z","valor": "232.00","status": false,"conta_id": 2580730,"usuario_id": 67261,"transferencia_id": null,"parcelamento_id": null}
        ]
    ).as('extrato')
}

export default buildRout
