import SocialIcons from "./SocialIcons";
import { Wrapper, Content, Mail, Info } from "./styled";

const Footer = () => (
    <Wrapper>
        <Content>Let's talk</Content>
        <Mail href="mailto:jakubwozny27@gmail.com">jakubwozny27@gmail.com</Mail>
        <Info>
         I'm open to IT support opportunities where I can help solve technical problems while 
         continuing to develop my skills in networking and system administration. &nbsp;👇
        </Info>
        <SocialIcons />
    </Wrapper>
);

export default Footer;
