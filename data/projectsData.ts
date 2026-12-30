type Project = {
  title: string
  description: string
  imgSrc: string
  href: string
}

type ProjectsData = {
  [locale: string]: Project[]
}

const projectsData: ProjectsData = {
  en: [
    {
      title: '4WD IoT Robot for Pest Detection and Deterrence',
      description: `Master's dissertation project in Computer Engineering and Internet of Things, completed in 2026. Development of a semi-autonomous mobile robot for precision agriculture, featuring ESP32, Raspberry Pi 4, sensors, MQTT communication, and computer vision using OpenCV and SSD MobileNet V3. The robot integrates a laser-based pan-tilt system and a web application built with React, Node.js, Express, MongoDB, and Socket.IO for monitoring and control. The prototype was validated in a controlled environment.`,
      imgSrc: '/static/images/robot-4wd-iot.png',
      href: '/blog/robo-4wd-iot',
    },
    {
      title: 'Electronic Components Stock Manager',
      description: `Tired of losing track of all your sensors and modules? This Laravel-powered app helps you manage your electronic parts inventory, with real-time stock tracking and a built-in API. Ideal for makers, hobbyists, and electronics enthusiasts.`,
      imgSrc: '/static/images/stock-manager.png',
      href: '/blog/electronic-components-stock-manager',
    },
    {
      title: 'SoundExplorer – Audio Search and Analysis',
      description: `Browse and analyze sound files like never before. This React-based web app connects to the Freesound.org API, offering advanced search by tags, duration, type and more – all in a responsive, accessible interface.`,
      imgSrc: '/static/images/soundexplorer.png',
      href: '/blog/sound-explorer',
    },
  ],

  pt: [
    {
      title: 'Robô 4WD IoT para deteção e dissuasão de pragas',
      description: `Projeto de dissertação do Mestrado em Engenharia Informática e Internet das Coisas, concluído em 2026. Desenvolvimento de um robô móvel semi-autónomo para agricultura de precisão, com ESP32, Raspberry Pi 4, sensores, comunicação MQTT e visão computacional com OpenCV e SSD MobileNet V3. Integra um sistema pan-tilt com laser e uma aplicação web desenvolvida em React, Node.js, Express, MongoDB e Socket.IO, para monitorização e controlo. O protótipo foi validado em ambiente controlado.`,
      imgSrc: '/static/images/robot-4wd-iot.png',
      href: '/blog/robo-4wd-iot',
    },
    {
      title: 'Gestor de stock de componentes eletrónicos',
      description: `Aplicação desenvolvida em Laravel para gerir o inventário de componentes eletrónicos, sensores e módulos, com acompanhamento de stock em tempo real e uma API integrada. Ideal para makers, entusiastas de eletrónica e projetos pessoais.`,
      imgSrc: '/static/images/stock-manager.png',
      href: '/blog/electronic-components-stock-manager',
    },
    {
      title: 'SoundExplorer – Pesquisa e análise de áudio',
      description: `Aplicação web desenvolvida em React, integrada com a API do Freesound.org, que permite pesquisar e analisar ficheiros de áudio através de etiquetas, duração, tipo e outros critérios, numa interface responsiva e acessível.`,
      imgSrc: '/static/images/soundexplorer.png',
      href: '/blog/sound-explorer',
    },
  ],
}

export default projectsData
