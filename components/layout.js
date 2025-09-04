import { useState, useEffect } from "react";
import Image from "next/legacy/image";
import Link from "next/link";
import styles from "../styles/Layout.module.css";

const Layout = ({ children }) => {
  return (
    <div>
      <Navbar />
      {children}
      <Footer />
    </div>
  );
};

export const Navbar = () => {
  const [toggleClass, setToggleClass] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      const scrollTopWindow = window.document.documentElement.scrollTop;
      if (scrollTopWindow > 50) {
        setToggleClass(true);
      } else {
        setToggleClass(false);
      }
    };

    // Attach the scroll event listener
    window.addEventListener("scroll", handleScroll);

    // Return a cleanup function to remove the listener when unmounting
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <>
      <div
        id="navbarScroll"
        className={
          toggleClass
            ? `${styles.navContainerScroll} ${styles.fade_in}`
            : `${styles.navContainer} ${styles.fade_in}`
        }
      >
        <div className={styles.logoBlock}>
          <Link href="/">
            <Image
              src="/LogoBlock.png"
              alt="Epvi-Logo"
              width="95"
              height="32"
            />
          </Link>
        </div>
        <div className={styles.navLinks} style={{ display: 'flex', justifyContent: 'center' }}>
          {/* <Link href="">Our App</Link> */}
          <Link href="/">Our Product</Link>
          <Link href="/#faq">FAQ</Link>
          <Link href="/Blog">Blogs</Link>
          <Link href="/about-us">About</Link>
        </div>
        <div className={styles.navActions}>
          <Link href="/#contact-us-id" id={styles.btn1}>
            Contact Us
          </Link>
          <Link href="https://wa.link/jjhrz8" id={styles.btn2} target="_blank" rel="noopener noreferrer">
            Get Smi-Fi
          </Link>
        </div>
      </div>
    </>
  );
};

export const Footer = () => {
  let copyRightDate = new Date();
  return (
    <>
      <div className={styles.footer_container}>
        <div className={styles.footer_hr_content}>
          <div className={styles.footer_hr}>
            <Image
              src="/hr_tag_design.png"
              alt="hr Tag design"
              layout="fill"
              objectFit="cover"
            />
          </div>
          <div className={styles.footer_content}>
            <div className={styles.footer_content_left}>
              <div className={styles.footer_content_app_links}>
                <Link href="https://play.google.com/store/apps/details?id=com.skipperuzumaki.epvi&hl=en_IN&gl=US&pli=1" target="_blank" rel="noopener noreferrer">
                  <Image
                    src="/play_store.png"
                    alt="play store design"
                    width="125"
                    height="36"
                  />
                </Link>
                <Link href="">
                  <Image
                    src="/apple_store.png"
                    alt="apple store design"
                    width="125"
                    height="36"
                  />
                </Link>
              </div>
              <div className={styles.footer_content_helper_links}>
                <div className={styles.footer_content_helper_links_txt}>
                  <Link href="/tnc">Terms of Use</Link>
                </div>
                <div className={styles.footer_content_helper_links_txt}>
                  <Link href="/privacy">Privacy Policy</Link>
                </div>
                <div className={styles.footer_content_helper_links_txt}>
                  <Link href="/refund-policy">Refund Policy</Link>
                </div>
              </div>
            </div>
            <div className={styles.footer_content_right}>
              <div className={styles.footer_social_media}>
                <Link href="https://twitter.com/epvi_india?lang=en" target="_blank" rel="noopener noreferrer">
                  <Image
                    src="/twitter.png"
                    alt="Twitter Icon"
                    width="30"
                    height="31"
                  />
                </Link>
                <Link href="https://www.instagram.com/epviindia/?hl=en" target="_blank" rel="noopener noreferrer">
                  <div>
                    <Image
                      src="/instagram.png"
                      alt="Instagram Icon"
                      width="30"
                      height="31"
                    />
                  </div>
                </Link>
                <Link href="https://www.youtube.com/channel/UC2JQRYpJMaQZKv2yBNkZ2Yg?app=desktop" target="_blank" rel="noopener noreferrer">
                  <div>
                    <Image
                      src="/youtube.png"
                      alt="youtube Icon"
                      width="30"
                      height="31"
                    />
                  </div>
                </Link>
                <Link href="https://in.linkedin.com/company/epviindia" target="_blank" rel="noopener noreferrer">
                  <div>
                    <Image
                      src="/linkedIn.png"
                      alt="youtube Icon"
                      width="30"
                      height="31"
                    />
                  </div>
                </Link>
              </div>
              <div className={styles.footer_copyright}>
                ©{copyRightDate.getFullYear()} All Rights Reserved.
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Layout;
