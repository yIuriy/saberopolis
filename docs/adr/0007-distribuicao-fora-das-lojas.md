# 0007 — Distribuição direta, sem lojas

**Status:** Aceito

## Contexto
Uso pessoal e com amigos. Play Store custa US$ 25 e exige processo de publicação; App Store exige Mac e US$ 99/ano.

## Decisão
Distribuir o APK assinado (ARM64) e o instalador NSIS/MSI diretamente. iOS fora do escopo por enquanto.

## Consequências
- Usuários precisam permitir "fontes desconhecidas" (Android) e passar pelo aviso do SmartScreen (Windows).
- A chave de assinatura do Android é crítica: perdê-la impede atualizar por cima.
