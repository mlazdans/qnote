// TODO: why this file is called 2x?
import { AttachToMessageReplyData } from "../modules/Messages.mjs";

function attachToMessage(reply: AttachToMessageReplyData | undefined) {
	// Cleanup already attached note
	document.querySelectorAll(".qnote-insidenote").forEach(e => e.remove());

	if(!reply){
		return;
	}

	// Default sanitizer config strips "class", which the template relies on
	const sanitizer = new Sanitizer();
	sanitizer.allowAttribute("class");

	if (reply.prefs.messageAttachTop) {
		const el = document.createElement("div");
		el.className = "qnote-insidenote qnote-insidenote-top";
		el.setHTML(reply.html, { sanitizer });
		document.body.prepend(el);
	}

	if (reply.prefs.messageAttachBottom) {
		const el = document.createElement("div");
		el.className = "qnote-insidenote qnote-insidenote-bottom";
		el.setHTML(reply.html, { sanitizer });
		document.body.append(el);
	}

	document.querySelectorAll(".qnote-insidenote").forEach(el => {
		if(el instanceof HTMLDivElement){
			el.addEventListener("mousedown", e => {
				if (e.detail > 1) {
					e.preventDefault();
				}
			});

			el.addEventListener("dblclick", e => {
				browser.runtime.sendMessage({ command: "PopNote", keyId: reply.keyId }); // Can't use classes from Message because of imports >:/
			});
		}
	});
}

browser.runtime.sendMessage({ command: "AttachToMessage" }).then(attachToMessage);
