const nodemailer = require("nodemailer");

async function enviarEmail() {
  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "wallacehenrique.silva@gmail.com",
      pass: "W4ll4c382218641",
    },
  });

  let info = await transporter.sendMail({
    from: '"Teste" <wallacehenrique.silva@gmail.com>',
    to: "destino@gmail.com",
    subject: "Teste",
    text: "Funcionou!",
  })

  console.log("Email enviado:", info.messageId);
}

enviarEmail();