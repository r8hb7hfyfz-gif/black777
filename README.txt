# BLACK777 — pacote de teste

## O que está pronto
- Interface responsiva preta e dourada.
- Abas Esportes, Cassino e Histórico.
- Jogos reais via API-Football quando a chave estiver configurada.
- Modo demonstração com partidas fictícias quando não houver chave.
- Bilhete e cassino usam somente créditos fictícios.
- Apostas/odds são ilustrativas; a API de futebol fornece partidas e placares, não odds de apostas.

## Para ligar os jogos reais
1. Crie uma conta em https://www.api-football.com/ e gere sua chave de API.
2. Instale Node.js (versão 18 ou superior).
3. Nesta pasta, copie `.env.example` para `.env`.
4. Cole sua chave no campo `API_FOOTBALL_KEY=` do `.env`.
5. Abra o terminal nesta pasta e execute:
   - `npm install`
   - `npm start`
6. Abra `http://localhost:3000` no navegador.

A chave fica no servidor, não no HTML. Não publique o arquivo `.env` nem envie sua chave em conversas.
O plano gratuito da API pode ter limites de requisições. Confira os limites atuais no painel da API.

## Limitações importantes
- Este pacote é um protótipo local, ainda não está hospedado na internet.
- Não é integração oficial com Flashscore. Usa API-Football/API-Sports para dados de futebol.
- Para todos os países/ligas, cobertura depende do plano e da disponibilidade da API.
- Sem chave válida, a página mostra partidas fictícias claramente sinalizadas como demonstração.
- Não há depósitos, saques, prêmios ou dinheiro real.
