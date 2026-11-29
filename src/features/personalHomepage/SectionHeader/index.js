import { Image, Content, Header, Info, Text, Container, MailButton, MailIcon } from "./styled";
import AutorPhoto from "../../../common/images/AuthorPhoto.jpg";
import ThemeSwitch from "../ThemeSwitch";

const SectionHeader = () => (
    <>
        <ThemeSwitch />
        <Container>
            <Image src={AutorPhoto} alt="Zdjęcie autora"></Image>
            <Content>
                <Info>This is</Info>
                <Header>Jakub Woźny</Header>
                <Text>
                    👨🏻‍💻 I 'm an aspiring IT Support Specialist interested in networking, system administration and cybersecurity.
                    <br />
                    I enjoy troubleshooting technical issues and developing my skills through hands-on projects. 
                </Text>
                <MailButton href="mailto:jakubwozny27@gmail.com">
                    <MailIcon />Hire me
                </MailButton>
            </Content>
        </Container>
    </>
);

export default SectionHeader;
