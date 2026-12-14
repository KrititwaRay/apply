import path from 'path';
import { fileURLToPath } from 'url';
import Email from 'email-templates';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/*
export class Mailer {
    constructor() { }

    async sendMail(from, to, subject, tplName, locals = {}, attachments = []) {

        try {
            const templateDir = path.join(__dirname, '../views/email-templates', tplName);

            const email = new Email({
                views: {
                    root: templateDir,
                    options: {
                        extension: 'ejs'
                    }
                }
            });

            const getMailBody = await email.render('html', locals);

            if (getMailBody) {
                let options = {
                    from: `"${from}" <${process.env.MAIL_USERNAME}>`,
                    to: to,
                    subject: subject,
                    html: getMailBody,
                    attachments: attachments
                };

                const _transport = nodemailer.createTransport({
                    service: 'gmail',
                    auth: {
                        user: process.env.MAIL_USERNAME,
                        pass: process.env.MAIL_PASSWORD,
                    }
                });

                let mailresponse = await _transport.sendMail(options);

                if (mailresponse) {
                    console.log(`an email has been sent: ${new Date()} with results: ${JSON.stringify(mailresponse)}`);
                    return true;
                } else {
                    return false;
                }
            }

        } catch (error) {
            console.error('Mailer error:', error);
            return false;
        }
    }
}
*/


export class Mailer {
    constructor() {
        // Create transporter ONCE (not inside function)
        this.transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.MAIL_USERNAME,
                pass: process.env.MAIL_PASSWORD,
            }
        });
    }

    async sendMail(from, to, subject, tplName, locals = {}, attachments = []) {
        try {
            const templateDir = path.join(__dirname, '../views/email-templates', tplName);

            const email = new Email({
                views: {
                    root: templateDir,
                    options: {
                        extension: 'ejs'
                    }
                }
            });

            const htmlBody = await email.render('html', locals);

            const options = {
                from: `"${from}" <${process.env.MAIL_USERNAME}>`,
                to,
                subject,
                html: htmlBody,
                attachments
            };

            const mailresponse = await this.transporter.sendMail(options);

            console.log("Mailer response:", mailresponse);

            //REAL SUCCESS CHECK
            if (mailresponse.accepted && mailresponse.accepted.length > 0) {
                return {
                    success: true,
                    email: to
                };
            } else {
                return {
                    success: false,
                    email: to
                };
            }

        } catch (error) {
            console.error(`Mailer error for ${to}:`, error.message);

            return {
                success: false,
                email: to
            };
        }
    }
}