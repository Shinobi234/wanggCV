export const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      contact: 'Contact'
    },
    home: {
      greeting: 'Hello, I am',
      title: 'IT Student & Developer',
      tagline: 'Passionate about creating innovative solutions through web development, mobile apps, and software testing',
      contactMe: 'Contact Me',
      viewProjects: 'View Projects',
      downloadCV: 'Download CV'
    },
    about: {
      title: 'About Me',
      intro: 'Dedicated IT Student with Passion for Innovation',
      bio: 'I am a 4th-year IT student at DaLat University, specializing in Python, Java, and web development. My journey in technology has been driven by curiosity and a desire to create meaningful digital solutions.',
      education: 'Education',
      educationDetails: 'Bachelor of Information Technology\nDaLat University, Lam Dong, Vietnam\n2021 - Present',
      skills: 'Technical Skills',
      interests: 'Interests',
      interestsList: ['Web Development', 'Mobile App Development', 'Software Testing', 'UI/UX Design', 'Open Source Contributing']
    },
    projects: {
      title: 'My Projects',
      subtitle: 'Here are some of my recent works',
      viewDemo: 'View Demo',
      viewCode: 'View Code',
      comingSoon: 'More projects coming soon...'
    },
    contact: {
      title: 'Get In Touch',
      subtitle: 'Feel free to reach out for collaborations or just a friendly hello',
      form: {
        name: 'Your Name',
        email: 'Your Email',
        message: 'Your Message',
        send: 'Send Message',
        sending: 'Sending...',
        success: 'Message sent successfully!',
        error: 'Failed to send message. Please try again.'
      },
      info: {
        email: 'Email',
        phone: 'Phone',
        location: 'Location',
        github: 'GitHub'
      }
    },
    footer: {
      rights: 'All rights reserved.',
      madeWith: 'Made with',
      by: 'by'
    }
  },
  vi: {
    nav: {
      home: 'Trang chủ',
      about: 'Giới thiệu',
      projects: 'Dự án',
      contact: 'Liên hệ'
    },
    home: {
      greeting: 'Xin chào, tôi là',
      title: 'Sinh viên IT & Lập trình viên',
      tagline: 'Đam mê tạo ra các giải pháp sáng tạo thông qua phát triển web, ứng dụng di động và kiểm thử phần mềm',
      contactMe: 'Liên hệ',
      viewProjects: 'Xem dự án',
      downloadCV: 'Tải CV'
    },
    about: {
      title: 'Giới thiệu',
      intro: 'Sinh viên IT tận tâm với niềm đam mê đổi mới',
      bio: 'Tôi là sinh viên năm cuối ngành Công nghệ Thông tin tại Đại học Đà Lạt, chuyên về Python, Java và phát triển web. Hành trình công nghệ của tôi được thúc đẩy bởi sự tò mò và mong muốn tạo ra các giải pháp số có ý nghĩa.',
      education: 'Học vấn',
      educationDetails: 'Cử nhân Công nghệ Thông tin\nĐại học Đà Lạt, Lâm Đồng, Việt Nam\n2021 - Hiện tại',
      skills: 'Kỹ năng kỹ thuật',
      interests: 'Sở thích',
      interestsList: ['Phát triển Web', 'Phát triển Ứng dụng Di động', 'Kiểm thử Phần mềm', 'Thiết kế UI/UX', 'Đóng góp Mã nguồn Mở']
    },
    projects: {
      title: 'Dự án của tôi',
      subtitle: 'Đây là một số công trình gần đây của tôi',
      viewDemo: 'Xem Demo',
      viewCode: 'Xem Code',
      comingSoon: 'Sẽ có thêm dự án sớm...'
    },
    contact: {
      title: 'Liên hệ',
      subtitle: 'Hãy liên hệ để hợp tác hoặc chỉ để chào hỏi thân thiện',
      form: {
        name: 'Tên của bạn',
        email: 'Email của bạn',
        message: 'Tin nhắn của bạn',
        send: 'Gửi tin nhắn',
        sending: 'Đang gửi...',
        success: 'Tin nhắn đã được gửi thành công!',
        error: 'Gửi tin nhắn thất bại. Vui lòng thử lại.'
      },
      info: {
        email: 'Email',
        phone: 'Điện thoại',
        location: 'Địa chỉ',
        github: 'GitHub'
      }
    },
    footer: {
      rights: 'Tất cả quyền được bảo lưu.',
      madeWith: 'Được tạo với',
      by: 'bởi'
    }
  }
};

export type Language = keyof typeof translations;
export type TranslationKey = keyof typeof translations.en;