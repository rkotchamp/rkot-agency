import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import rkotAvatar from "../../assets/Images/rkotAvatar.png";
import "./ChatPhone.css";

// Default conversation. "me" is the customer, "rkot" is us.
// Typing entries show the "..." bubble before the next Rkot message.
const DEFAULT_CONVO = [
  { type: "msg", from: "me", time: "10:02 AM", text: "Hey, our website is down 😩 Customers are calling" },
  { type: "typing" },
  { type: "msg", from: "rkot", time: "10:09 AM", text: "On it 🛠️ Checking now." },
  { type: "typing" },
  { type: "msg", from: "rkot", time: "10:31 AM", text: "Fixed ✅ A plugin update failed, so we rolled it back. Your site is live again." },
  { type: "msg", from: "me", time: "10:32 AM", text: "You’re a lifesaver 🙏" },
];

// "10:02 AM" -> "10:02" for the status bar
const clockTime = (t) => t.replace(/\s?[AP]M$/, "");

function ChatPhone({
  convo = DEFAULT_CONVO,
  replyChip = "Replies within 1 business hour",
  resolvedText = "Site back online",
  label = "Example support chat: a client's website goes down and Rkot fixes it within the hour",
}) {
  const CONVO = convo;
  const rootRef = useRef(null);
  const clockRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray(".chatPhone_item");
      const messages = items.filter((el) => !el.classList.contains("is-typing"));

      // Reduced motion: just show the finished conversation.
      if (reduceMotion) {
        gsap.set(items.filter((el) => el.classList.contains("is-typing")), {
          display: "none",
        });
        gsap.set(".chatPhone_status", { autoAlpha: 1 });
        clockRef.current.textContent = clockTime(CONVO[CONVO.length - 1].time);
        return;
      }

      // Gentle 3D float of the whole phone.
      gsap.to(".chatPhone_device", {
        y: -12,
        rotateY: -8,
        duration: 3,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });

      // Start state: everything hidden.
      tl.set(items, { display: "none", autoAlpha: 0 });
      tl.call(() => {
        clockRef.current.textContent = clockTime(CONVO[0].time);
      });
      tl.set(".chatPhone_status", { autoAlpha: 0, y: 10 });
      tl.to({}, { duration: 0.6 });

      items.forEach((el) => {
        const isTyping = el.classList.contains("is-typing");
        const isMe = el.classList.contains("is-me");
        const time = el.dataset.time;

        if (time) {
          tl.call(() => {
            clockRef.current.textContent = clockTime(time);
          });
        }
        tl.set(el, { display: "flex" });
        tl.fromTo(
          el,
          { autoAlpha: 0, y: 14, scale: 0.85, transformOrigin: isMe ? "100% 100%" : "0% 100%" },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, ease: "back.out(1.7)" }
        );

        if (isTyping) {
          const dots = el.querySelectorAll("span");
          tl.fromTo(
            dots,
            { y: 0 },
            { y: -4, duration: 0.25, stagger: 0.12, yoyo: true, repeat: 3, ease: "sine.inOut" }
          );
          tl.to(el, { autoAlpha: 0, duration: 0.15 });
          tl.set(el, { display: "none" });
        } else {
          tl.to({}, { duration: isMe ? 0.9 : 1.2 });
        }
      });

      // "Site back online" pill, hold, then clear the chat for the next loop.
      tl.to(".chatPhone_status", { autoAlpha: 1, y: 0, duration: 0.5, ease: "back.out(1.7)" });
      tl.to({}, { duration: 3 });
      tl.to([...messages, ".chatPhone_status"], {
        autoAlpha: 0,
        y: -10,
        duration: 0.4,
        stagger: 0.05,
      });
    }, root);

    return () => ctx.revert();
  }, [CONVO]);

  return (
    <div className="chatPhone" ref={rootRef} aria-label={label}>
      <div className="chatPhone_device">
        <div className="chatPhone_screen">
          {/* iPhone-style status bar */}
          <div className="chatPhone_statusBar" aria-hidden="true">
            <span className="chatPhone_clock" ref={clockRef}>
              {clockTime(CONVO[0].time)}
            </span>
            <span className="chatPhone_island" />
            <span className="chatPhone_sysIcons">
              <svg viewBox="0 0 18 12" width="17" height="11">
                <rect x="0" y="8" width="3" height="4" rx="1" />
                <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
                <rect x="10" y="3" width="3" height="9" rx="1" />
                <rect x="15" y="0" width="3" height="12" rx="1" />
              </svg>
              <svg viewBox="0 0 16 12" width="15" height="11">
                <path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0L8 11.5Zm-4.2-4.3L2.3 5.7a8 8 0 0 1 11.4 0l-1.5 1.5a5.9 5.9 0 0 0-8.4 0ZM0 3.4 1.5 2a11.3 11.3 0 0 1 13 0L16 3.4a13.4 13.4 0 0 0-16 0Z" />
              </svg>
              <span className="chatPhone_battery">
                <span />
              </span>
            </span>
          </div>

          {/* Chat app header */}
          <div className="chatPhone_header">
            <svg className="chatPhone_back" viewBox="0 0 10 18" width="10" height="18" aria-hidden="true">
              <path d="M9 1 1 9l8 8" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className="chatPhone_avatar">
              <img src={rkotAvatar} alt="" />
              <span className="chatPhone_online" />
            </div>
            <div className="chatPhone_who">
              <p className="chatPhone_name">
                Rkot Support
                <svg className="chatPhone_verified" viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
                  <circle cx="8" cy="8" r="8" />
                  <path d="m4.6 8.2 2.2 2.2 4.6-4.8" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </p>
              <p className="chatPhone_sub">Online</p>
            </div>
            <svg className="chatPhone_call" viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">
              <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8Z" />
            </svg>
          </div>

          <div className="chatPhone_body" aria-hidden="true">
            <div className="chatPhone_dayChip">Today</div>
            <div className="chatPhone_infoChip">
              <svg viewBox="0 0 16 16" width="11" height="11">
                <circle cx="8" cy="8" r="7" fill="none" strokeWidth="1.6" />
                <path d="M8 4.5V8l2.4 1.6" fill="none" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              {replyChip}
            </div>
            {CONVO.map((item, i) =>
              item.type === "typing" ? (
                <div className="chatPhone_item is-typing is-rkot" key={i}>
                  <div className="chatPhone_bubble chatPhone_typing">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              ) : (
                <div className={`chatPhone_item is-${item.from}`} key={i} data-time={item.time}>
                  <div className="chatPhone_bubble">
                    <p>{item.text}</p>
                    <time>{item.time}</time>
                  </div>
                </div>
              )
            )}
          </div>

          <div className="chatPhone_status">
            <span className="chatPhone_dot" /> {resolvedText}
          </div>
        </div>
      </div>
      <div className="chatPhone_shadow" />
    </div>
  );
}

export default ChatPhone;
