# 0005 — Login com e-mail e senha, sem envio de e-mail

**Status:** Aceito

## Contexto
O plano era login por código enviado ao e-mail (link mágico não abre dentro do app). O Supabase passou a exigir SMTP próprio para editar o modelo de e-mail, e o envio embutido tem limite de poucos e-mails por hora.

## Decisão
E-mail + senha com "Confirm email" desligado no projeto. Nenhum e-mail é enviado.

## Consequências
- Zero configuração de e-mail; funciona igual no PC e no celular.
- E-mail não é verificado; senha esquecida é redefinida pelo painel (Authentication → Users).
- Se o app ficar público, revisar: ligar confirmação + SMTP (Gmail/Resend/Brevo).
