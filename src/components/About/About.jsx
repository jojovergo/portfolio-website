import React from 'react'
import './About.css'
import profile_img from '../../assets/joleen.jpg'

const About = () => {
  return (
    <div id='about' className='about'>
      <div className='about-title'>
        <h1>About Me</h1>
    </div>
       <div className='about-sections'>
        <div className='about-left'>
            <img src={profile_img} alt=''/>
        </div>
        <div className='about-right'>
            <div className='about-para'>
                <h1>Full Stack Developer!</h1>
                <p>“I'm a passionate web developer with a love for clean design, 
                responsive layouts, and interactive user experiences. 
                I enjoy turning ideas into real-world applications 
                using modern tools like React, Tailwind CSS, and ShadCN. 
                Whether it's crafting beautiful frontends or building full-stack solutions, 
                I'm always excited to bring projects to life. I specialize in building modern,
                responsive websites with a focus on clean design and user experience. 
                I love solving problems and bringing creative ideas to life through code. 
                I’m a creative thinker and problem-solver who loves turning ideas into reality with code. 
                Web development lets me mix design, logic, and a bit of magic — and 
                I’m all about creating meaningful digital experiences.”</p>
            </div>
            <div className='about-skills'>
                <div className='about-skill'><p>HTML & CSS</p><hr style={{width:"50%"}}/></div>
                <div className='about-skill'><p>React JS</p><hr style={{width:"60%"}}/></div>
                <div className='about-skill'><p>Javascript</p><hr style={{width:"50%"}}/></div>
                <div className='about-skill'><p>Next JS</p><hr style={{width:"50%"}}/></div>
            </div>
        </div>
    </div>
        <div  className='about-achievements'>
            <div className='about-achievement'>
                <h1>3+</h1>
                <p>YEARS OF EXPERIENCE</p>
            </div>
            <div className='about-achievement'>
                <h1>20+</h1>
                <p>PROJECTS COMPLETED</p>
            </div>
            <div className='about-achievement'>
                <h1>10+</h1>
                <p>HAPPY CLIENTS</p>
            </div>
        </div>
</div>
  )
}

export default About