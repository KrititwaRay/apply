import express from 'express';
import dotenv from 'dotenv';
import multer from 'multer';
import pLimit from 'p-limit';


dotenv.config()
const app = express()
const PORT = 3000;

import engine from 'ejs-locals';

import { Mailer } from './helper/mailer.js';
const mailer = new Mailer()

// Store uploaded file in memory (no disk write needed)
const upload = multer({ storage: multer.memoryStorage() });

app.engine('ejs', engine);
app.set('view engine', 'ejs');

/* app.post('/send', upload.single('resume'), async (req, res) => {
    try {
        let emailArray = [
            "krititwa.ray.office@gmail.com",
            "krititwa17@gmail.com",
            "krititwar97@gmail.com",
            "krititwaray1997@gmail.com",
            "krititwar17@gmail.com",
            // "career@espsofttech.com",
            // "hr@logixmart.com",
            // "career@codeverseit.in",
            // "hr@redappletech.com",
            // "ekanansha.sharma@xicom.biz",
            // "hr@marioxsoftware.co",
            // "hr@seoily.com",
            // "dikshaverma@apptunix.com",
            // "ayushi@clarigoinfotech.com",
        ];

        let userName = "Krititwa Ray";
        let subject = "Application for Node.js Developer";

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "No file uploaded"
            });
        }

        const attachments = [
            {
                filename: req.file.originalname,
                content: req.file.buffer,
                contentType: req.file.mimetype
            }
        ];

        let successCount = 0;
        let failedCount = 0;
        let failedEmails = [];

        for (const email of emailArray) {
            const result = await mailer.sendMail(
                userName,
                email,
                subject,
                'apply',
                {},
                attachments
            );

            if (result.success) {
                successCount++;
            } else {
                failedCount++;
                failedEmails.push(email);
            }
        }

        return res.status(200).json({
            success: true,
            message: "Email process completed",
            data: {
                total: emailArray.length,
                successCount,
                failedCount,
                failedEmails
            }
        });

    } catch (error) {
        console.error("Error:", error);
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});
 */


// ------------------ ROUTE ------------------
app.post('/send', upload.single('resume'), async (req, res) => {
    try {
        const emailArray = [

            // "CV@Arabianfal.com",
            // "Cv@aldawaa.com.sa",
            // "Hr.qrm@hotmail.com",
            // "Rec@alojaimi.com",
            // "Recruitment@rawabiholding.com",
            // "Job.s6@hotmail.com",
            // "Careers@dnata.com",
            // "Hr@alesayi_motors.com",
            // "Hr@alarayan.com",
            // "Recruiting.ksa@mcmermott.com",
            // "Recruitment@aytb.com",
            // "Wadaef@gtecorp.com",
            // "Careers@nesr.com",
            // "Recruit@farm.com.sa",
            // "Info@alhumamlaw.com",
            // "Hr1@gulfteksaudi.com",

            // "Catcosa@catcosa.com",
            // "Cv@tafear.com",
            // "Recruitment@sraco.com.sa",
            // "Info@atco.com.sa",
            // "HRdepartmental@sa.yokogawa.com",
            // "Recruitment@shadeco.com",
            // "Klc.hr@alkafaa.com",
            // "Kbr-amcdehr@kbr.com",
            // "Recruitment@batook.com",
            // "Career@shawarmer.com",
            // "Hrsupport@archirodon.net",
            // "Jobs@binajinah.com",
            // "Marketing.np@nesma.com",


            // "Wadaef2019@abdulla-fouad.com",
            // "Careers@innosoft.sa",
            // "M@startime.com.sa",
            // "job@musk.sa.com",
            // "Shababwatansa@gmail.com",
            // "j@sabksa.com",
            // "al.alshaikh@bonyan.sa",
            // "ymohammed@innovest.com.sa",
            // "al.alshaikh@bonyan.sa",
            // "s.alwadi@nhc.sa",
            // "i.atassi@artar.com.sa",
            // "oalkhunaizi@darwaemaar.com",
            // "jobs@almasah.net",
            // "recruitment.amjad@gmail.com",
            // "jobrydlaw@gmail.com",
            // "Job@almoosahospital.com.sa",
            // "recruitment@almoosahospital.com.sa",


            // "jobs@sghgroup.net",
            // "career.dmm@sghgroup.net",
            // "talent.acquisition@drsulaimanalhabib.com",
            // "Careers@jhah.com",
            // "hrd@alahsahospital.com.sa",
            // "career@almanahospital.com.sa",
            // "info@familycare.com.sa",
            // "info@ramclinics.com",
            // "HR.DSFHR@fakeeh.care",
            // "career@mouwasat.com",
            // "careers@dallah-hospital.com",
            // "hr.phc@drsulaimanalhabib.com",
            // "careers@almurjanhospital.com",
            // "hiringnow.ksa@gmail.com",
            // "talent.acquisition@drsulaimanalhabib.com"




            // "kanikaaj@amazon.com",
            // "pallavi.mr@zeptonow.com",
            // "ext-lakshmi.kondavadi@zeptonow.com",
            // "careers@zymesolutions.com",
            // "pradep.s@zuper.co",
            // "hari@zumen.com",
            // "punitha.n@zucisystems.com",
            // "jithesh.v@zucisystems.com",
            // "vrunda.reddy@zte.com.cn",
            // "santhkumar@zte.com",
            // "ashu.gupta@zte.com",
            // "bal.birla@zopnow.com",
            // "soumya@zoondia.in",


            // "greg@zoomcar.com",
            // "shruti.goel@zomato.com",
            // "kishan.jadaun@zomato.com",
            // "daminee@zomato.com",
            // "shaiju@zmcit.com",
            // "humanresources@zivame.com",
            // "swatip@zimetrics.com",
            // "hr@zillionsoft.com",
            // "monika.miglani@zigram.tech",
            // "kiran.s@zerone-consulting.com",
            // "bdeepa@zeomega.com",
            // "ankita@zenwork.com",
            // "pooja@zentekinfosoft.com",
            // "rajsekhar.dangeti@zensark.com",
            // "p.bubna@zensar.com",
            // "dreamcareers@zensar.com",


            // "jobs@zenqa.com",
            // "ravi.kuchampudi@zenq.com",
            // "sanjayj@zenoti.com",
            // "rupab@zenoti.com",
            // "purvap@zenoti.com",
            // "panchalid@zenoti.com",
            // "vijayr@zenithsoft.com",
            // "sushma@zenithsoft.com",
            // "kalpana@zenithsoft.com",
            // "hr@zenithsoft.com",
            // "careers@zenithsoft.com",
            // "career@zenithsoft.com",
            // "navneeta.surve@zenithinfotech.com",
            // "sanjayv@zenithsoft.com",
            // "dhritiparnad@zendrive.com",
            // "amreshm@zendrive.com",
            // "vishal.kanade@zenart.com",
            // "ritu.malhotra@zemosolabs.com",
            // "mahesh.h@zelitesolutions.com",



            "indiajobs@zedo.com",
            "chitram@zconsolutions.com",
            "jyoti.singh@zapcg.com",
            "priti.mhatre@zaggle.in",
            "paromita.areng@zaggle.in",
            "divya.beneesh@zaggle.in",
            "career@yti.yokogawa.com",
            "rakesh@ysc.co.in",
            "mmhamankar@yotta.com",
            "people@yostechnologies.com",
            "avaka@yodlee.com",
            "priya.bhogineni@yexle.com",
            "ankur.nayyar@yesbank.in",
            "Delhi_IT@yahoogroups.com",
            "Calcutta_IT@yahoogroups.com",
            "nikita_aggrawal@yahoo.com",
            "vynco_hr@yahoo.com",
            "shivam_swaroop@yahoo.com",
            "rs_placementconsultants@yahoo.com",





        ];

        const userName = "Krititwa Ray";
        const subject = "Software Developer Role – Available for Immediate Joining";

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "No file uploaded"
            });
        }

        const attachments = [
            {
                filename: req.file.originalname,
                content: req.file.buffer,
                contentType: req.file.mimetype
            }
        ];

        // LIMIT CONCURRENCY (important)
        const limit = pLimit(5); // max 5 emails at a time

        const emailPromises = emailArray.map(email =>
            limit(async () => {
                try {
                    const result = await mailer.sendMail(
                        userName,
                        email,
                        subject,
                        'apply',
                        {},
                        attachments
                    );

                    return {
                        email,
                        success: result.success
                    };
                } catch (err) {
                    return {
                        email,
                        success: false
                    };
                }
            })
        );

        const results = await Promise.all(emailPromises);

        // result processing
        let successCount = 0;
        let failedCount = 0;
        let failedEmails = [];

        results.forEach(r => {
            if (r.success) {
                successCount++;
            } else {
                failedCount++;
                failedEmails.push(r.email);
            }
        });

        return res.status(200).json({
            success: true,
            message: "Email process completed",
            data: {
                total: emailArray.length,
                successCount,
                failedCount,
                failedEmails
            }
        });

    } catch (error) {
        console.error("Error:", error);
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
})



