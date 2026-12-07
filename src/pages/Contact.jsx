import { useCallback, useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Modal from "@mui/material/Modal";
import TextField from "@mui/material/TextField";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import "./Contact.css";

// EmailJS IDs. The public key is designed to be visible in browser code.
// In the EmailJS dashboard, restrict allowed origins to your site's domain to stop misuse.
const EMAILJS_SERVICE_ID = "service_qsqu3ab";
const EMAILJS_TEMPLATE_ID = "template_rdcewdd";
const EMAILJS_PUBLIC_KEY = "zW-BHOZgglv8ifbYY";

export const Contact = () => {
    const nameRef = useRef(null);
    const emailRef = useRef(null);
    const messageRef = useRef(null);

    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [messageSent, setMessageSent] = useState(false);

    useEffect(() => {
        emailjs.init(EMAILJS_PUBLIC_KEY);
    }, []);

    const hideSuccess = useCallback(() => setMessageSent(false), []);

    const handleOpen = () => {
        setError("");
        setOpen(true);
    };

    const handleClose = () => {
        if (!loading) setOpen(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        try {
            await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
                name: nameRef.current.value,
                recipient: emailRef.current.value,
                message: messageRef.current.value,
            });
            // Close only after the message has actually been sent, so nothing typed is lost on failure.
            setOpen(false);
            setMessageSent(true);
        } catch (err) {
            console.error(err);
            setError("Sorry, your message couldn't be sent. Please try again, or contact me on LinkedIn.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="Contact">
            <div className="message" role="status" aria-live="polite">
                {messageSent ? <AlertBox onDone={hideSuccess} /> : null}
            </div>

            <h2 className="contactHeader">Let's Work Together</h2>

            <div style={{ display: "block", padding: 30 }}>
                <button type="button" className="get-in-touch" onClick={handleOpen}>
                    Get in Touch
                </button>

                <Modal open={open} onClose={handleClose} className="contactModal" aria-labelledby="contact-form-title">
                    <div className="contactBody">
                        <section className="form-class">
                            <h3 id="contact-form-title" className="contactFormTitle">Send me a message</h3>
                            <form className="for" onSubmit={handleSubmit}>
                                <TextField inputRef={nameRef} id="name" name="name" required label="Name" variant="standard" type="text" fullWidth margin="normal" autoComplete="name" />
                                <TextField inputRef={emailRef} id="email" name="email" required label="Email" variant="standard" type="email" fullWidth margin="normal" autoComplete="email" />
                                <TextField inputRef={messageRef} id="message" name="message" required label="Message" variant="standard" multiline minRows={4} fullWidth margin="normal" />

                                {error && (
                                    <Alert severity="error" sx={{ mt: 2 }}>
                                        {error}
                                    </Alert>
                                )}

                                <button className="send" type="submit" disabled={loading}>
                                    {loading ? <CircularProgress size={16} color="inherit" /> : "Send"}
                                </button>
                            </form>
                        </section>
                    </div>
                </Modal>
            </div>
        </div>
    );
};

const AlertBox = ({ onDone }) => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const fade = setTimeout(() => setIsVisible(false), 4500);
        const done = setTimeout(onDone, 5000);
        return () => {
            clearTimeout(fade);
            clearTimeout(done);
        };
    }, [onDone]);

    return (
        <div className={`alert-box ${isVisible ? "" : "fade-out"}`}>
            <Alert severity="success" onClose={onDone}>
                Your message has been sent. Thank you!
            </Alert>
        </div>
    );
};
