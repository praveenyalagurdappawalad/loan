package com.finance.service;

import com.finance.model.Client;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import jakarta.mail.internet.MimeMessage;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${app.company.email}")
    private String companyEmail;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendApplicationNotification(Client client) {
        try {
            MimeMessage msg = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(msg, true, "UTF-8");

            String loanType = (client.getLoanType() != null && !client.getLoanType().isBlank())
                    ? client.getLoanType() : "Not specified";

            helper.setFrom("praveenwalad07@gmail.com", "Laxmi Finance");
            helper.setTo(companyEmail);
            helper.setSubject("New Loan Application - " + client.getName() + " [" + loanType + "]");
            helper.setText(buildHtml(client, loanType), true);

            mailSender.send(msg);
            System.out.println("[EmailService] Email sent successfully to " + companyEmail);

        } catch (Exception e) {
            System.err.println("[EmailService] Failed to send email: " + e.getMessage());
        }
    }

    private String buildHtml(Client client, String loanType) {
        String timestamp = LocalDateTime.now()
                .format(DateTimeFormatter.ofPattern("dd MMM yyyy, hh:mm a"));

        return "<html><head><meta charset='UTF-8'>"
            + "<style>"
            + "body{font-family:Segoe UI,Arial,sans-serif;background:#f4f7fc;margin:0;padding:0}"
            + ".wrap{max-width:600px;margin:30px auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,.1)}"
            + ".hdr{background:linear-gradient(135deg,#4a0072,#7b1fa2);padding:32px 36px;text-align:center}"
            + ".hdr h1{color:#fff;margin:0;font-size:22px}"
            + ".hdr p{color:rgba(255,255,255,.75);margin:6px 0 0;font-size:13px}"
            + ".badge{display:inline-block;background:#f0a500;color:#1a0a2e;padding:4px 14px;border-radius:50px;font-size:12px;font-weight:700;margin-top:12px}"
            + ".body{padding:32px 36px}"
            + ".alert{background:#fff8e1;border-left:4px solid #f0a500;padding:12px 16px;border-radius:6px;margin-bottom:24px;font-size:14px;color:#5d4037}"
            + "table{width:100%;border-collapse:collapse}"
            + "td{padding:12px 14px;font-size:14px;border-bottom:1px solid #f0f0f0}"
            + "td:first-child{color:#888;font-weight:600;width:38%}"
            + "td:last-child{color:#222}"
            + ".ftr{background:#f4f7fc;padding:20px 36px;text-align:center;font-size:12px;color:#aaa}"
            + "</style></head><body>"
            + "<div class='wrap'>"
            + "<div class='hdr'>"
            + "<h1>Laxmi Finance</h1>"
            + "<p>New Loan Application Received</p>"
            + "<span class='badge'>ACTION REQUIRED</span>"
            + "</div>"
            + "<div class='body'>"
            + "<div class='alert'>A new client has submitted a loan enquiry. Please follow up within 24 hours.</div>"
            + "<table>"
            + "<tr><td>Full Name</td><td><strong>" + client.getName() + "</strong></td></tr>"
            + "<tr><td>Email</td><td><a href='mailto:" + client.getEmail() + "' style='color:#7b1fa2'>" + client.getEmail() + "</a></td></tr>"
            + "<tr><td>Phone</td><td><a href='tel:" + client.getPhone() + "' style='color:#7b1fa2'>" + client.getPhone() + "</a></td></tr>"
            + "<tr><td>Loan Type</td><td><strong style='color:#7b1fa2'>" + loanType + "</strong></td></tr>"
            + "<tr><td>Message</td><td>" + client.getMessage() + "</td></tr>"
            + "<tr><td>Submitted At</td><td>" + timestamp + "</td></tr>"
            + "</table>"
            + "</div>"
            + "<div class='ftr'>Laxmi Finance Pvt. Ltd. &nbsp;|&nbsp; praveenwalad07@gmail.com &nbsp;|&nbsp; +91 95357 94982</div>"
            + "</div>"
            + "</body></html>";
    }
}
