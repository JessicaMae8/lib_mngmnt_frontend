// Email notification service
class EmailService {
  // Mock email service - in a real app, this would integrate with an email API
  static async sendNotification(recipient, subject, message) {
    console.log('Sending email notification:');
    console.log('To:', recipient);
    console.log('Subject:', subject);
    console.log('Message:', message);

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // In a real implementation, you would call an email service API here
    // For example: await fetch('/api/send-email', { method: 'POST', body: JSON.stringify({ recipient, subject, message }) });

    return { success: true };
  }

  static async sendBookBorrowedNotification(userEmail, userName, bookTitle, dueDate) {
    const subject = `Book Borrowed: ${bookTitle}`;
    const message = `
      Dear ${userName},

      You have successfully borrowed "${bookTitle}" from the library.

      Due Date: ${dueDate}

      Please return the book by the due date to avoid late fees.

      Best regards,
      Library Management System
    `;

    return await this.sendNotification(userEmail, subject, message);
  }

  static async sendBookReturnedNotification(userEmail, userName, bookTitle) {
    const subject = `Book Returned: ${bookTitle}`;
    const message = `
      Dear ${userName},

      You have successfully returned "${bookTitle}" to the library.

      Thank you for using our library services!

      Best regards,
      Library Management System
    `;

    return await this.sendNotification(userEmail, subject, message);
  }

  static async sendOverdueNotification(userEmail, userName, bookTitle, daysOverdue) {
    const subject = `Overdue Book Notice: ${bookTitle}`;
    const message = `
      Dear ${userName},

      The book "${bookTitle}" is ${daysOverdue} days overdue.

      Please return it as soon as possible to avoid additional late fees.

      Best regards,
      Library Management System
    `;

    return await this.sendNotification(userEmail, subject, message);
  }
}

export default EmailService;