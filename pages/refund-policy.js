import Link from "next/link";
import styles from "../styles/Privacy.module.css";
import Image from "next/image";

const RefundPolicy = () => {
    return (
        <div className={styles.privacy_main}>
            <div className={styles.privacy_container}>
                <div className={styles.home_btn}>
                    <Link href="/">
                        <div className={styles.privacy_make_inline}>
                            <Image
                                src="/fa_left_arrow.png"
                                alt="fa_left_arrow image "
                                width="14"
                                height="16"
                            />
                            <p>{"   "}Back to Home page</p>
                        </div>
                    </Link>
                </div>

                {/* Content */}
                <div className={styles.privacy_heading}>
                    <div>Returns & Refunds policy</div>
                </div>
                <div className={styles.privacy_question_answer}>
                    <div className={styles.privacy_inside_p}>
                        <span>
                            You are entitled to cancel your order within 2 days without giving any reason for doing so.
                        </span>
                    </div>
                    <div className={styles.privacy_inside_p}>
                        <span> The deadline for canceling an order is 5 days from the date you received the goods or on which a third party you have appointed, who is not the carrier, takes possession of the product delivered.</span>
                    </div>
                    <div className={styles.privacy_inside_p}>
                        <span>In order to exercise your right of cancellation, you must inform us of your decision by means of a clear statement.</span>
                    </div>
                    <div className={styles.privacy_inside_p}>
                        <span> You can inform us of your decision by e-mail contactus@epviindia.com</span>
                    </div>
                    <div className={styles.privacy_inside_p}>
                        <span>We will reimburse you no later than 7 days from the day on which we receive the returned goods. We will use the same means of payment as you used for the order, and you will not incur any fees for such reimbursement.</span>
                    </div>
                    <div className={styles.privacy_inside_p}>
                        <span>Conditions for returns: In order for the goods to be eligible for a return, please make sure that:</span>
                    </div>

                    <div className={styles.privacy_inside_p}>
                        <span>The goods and services were purchased in the last 3 days The goods and services are in the original packaging and not damaged. The following goods and services cannot be returned:</span>
                    </div>
                    <div className={styles.privacy_inside_p}>
                        <span>The supply of goods and services made to your specifications or clearly personalized. The supply of goods and services which according to their nature are not suitable to be returned, for example goods which deteriorate rapidly or where the date of expiry is over. The supply of goods and services which are not suitable for return due to health protection or hygiene reasons and were unsealed after delivery. The supply of goods and services which are, after delivery, according to their nature, inseparably mixed with other items. We reserve the right to refuse returns of any merchandise that does not meet the above return conditions at our sole discretion.</span>
                    </div>
                    <div className={styles.privacy_inside_p}>
                        <span>Returning goods and services You are responsible for the cost and risk of returning the goods and services to us. You should send the goods to the following address:</span>
                    </div>

                    <div className={styles.privacy_inside_p}>
                        <span>
                            165P, sector 55, Gurgaon, HR-122001
                        </span>
                    </div>
                    <div className={styles.privacy_inside_p}>
                        <span>
                            We cannot be held responsible for goods damaged or lost in return shipment. Therefore, we recommend an insured and trackable mail service. We are unable to issue a refund without actual receipt of the goods or proof of received return delivery.
                        </span>
                    </div>
                    <div className={styles.privacy_inside_p}>
                        <span>
                            Gifts: If the goods were marked as a gift when purchased and then shipped directly to you, you'll receive a gift credit for the value of your return. Once the returned product is received, a gift certificate will be mailed to you.
                        </span>
                    </div>
                    <div className={styles.privacy_inside_p}>
                        <span>
                            If the goods weren't marked as a gift when purchased, or the gift giver had the order shipped to themselves to give it to you later, We will send the refund to the gift giver.
                        </span>
                    </div>
                    <div className={styles.privacy_inside_p}>
                        <span>
                            Contact Us If you have any questions about our Returns and Refunds Policy, please contact us by e-mail
                            {" "}
                            <span style={{ textDecoration: 'underline', color: 'blue' }}>
                                contactus@epviindia.com
                            </span>
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default RefundPolicy;