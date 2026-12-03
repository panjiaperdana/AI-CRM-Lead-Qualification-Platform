const WEBHOOK_URL =
"http://localhost:5678/webhook/9e63b3e6-f869-41e5-a71c-11199fd8ccfa";

let sessionId =
localStorage.getItem("sessionId");

if (!sessionId) {
    sessionId = crypto.randomUUID();

    localStorage.setItem(
        "sessionId",
        sessionId
    );
}

const chatContainer =
document.getElementById("chat");

const sendButton =
document.getElementById("sendButton");

function scrollToBottom() {

    chatContainer.scrollTop =
    chatContainer.scrollHeight;
}

function addMessage(role, text) {

    const wrapper =
    document.createElement("div");

    wrapper.classList.add(
        "message",
        role
    );

    wrapper.innerHTML = `
        <div class="bubble">
            ${text}
        </div>
    `;

    chatContainer.appendChild(
        wrapper
    );

    scrollToBottom();
}

function getPriorityClass(priority) {

    if (!priority)
        return "priority-medium";

    switch (
        priority.toLowerCase()
    ) {
        case "high":
            return "priority-high";

        case "low":
            return "priority-low";

        default:
            return "priority-medium";
    }
}

function renderLeadCards(leads) {

    const wrapper =
    document.createElement("div");

    wrapper.classList.add(
        "message",
        "assistant"
    );

    let html = "";

    leads.forEach(lead => {

        html += `
        <div class="lead-card">

            <div class="lead-header">

                <strong>
                    ${lead.name ?? "-"}
                </strong>

                <span class="${getPriorityClass(
                    lead.priority
                )}">
                    ${lead.priority ?? "-"}
                </span>

            </div>

            <div>🆔 ${lead.id ?? "-"}</div>
            <div>🏢 ${lead.company ?? "-"}</div>
            <div>💼 ${lead.position ?? "-"}</div>
            <div>⭐ Score: ${lead.score ?? "-"}</div>

            ${
                lead.reason
                ? `
                <div class="reason">
                    ${lead.reason}
                </div>
                `
                : ""
            }

        </div>
        `;
    });

    wrapper.innerHTML = html;

    chatContainer.appendChild(
        wrapper
    );

    scrollToBottom();
}

function renderLeadDetail(lead) {

    renderLeadCards([lead]);
}

async function sendMessage() {

    const textarea =
    document.getElementById("message");

    const message =
    textarea.value.trim();

    if (!message)
        return;

    addMessage(
        "user",
        message
    );

    textarea.value = "";

    document.getElementById(
        "loading"
    ).innerText =
    "Processing ...";

    try {

        const response =
        await fetch(
            WEBHOOK_URL,
            {
                method: "POST",
                headers: {
                    "Content-Type":
                    "application/json"
                },
                body: JSON.stringify({
                    sessionId,
                    message
                })
            }
        );

        const data =
        await response.json();

        console.log(
            "Response:",
            data
        );

        let parsedData = data;

        if (
            data.output &&
            typeof data.output === "string"
        ) {

            try {

                parsedData =
                JSON.parse(
                    data.output
                );

            } catch {

                parsedData = {
                    type:
                    "chat_message",
                    reply:
                    data.output
                };

            }
        }

        if (
            parsedData.type ===
            "lead_list"
        ) {

            renderLeadCards(
                parsedData.data
            );

        }
        else if (
            parsedData.type ===
            "lead_detail"
        ) {

            renderLeadDetail(
                parsedData.data
            );

        }
        else {

            addMessage(
                "assistant",
                parsedData.reply ||
                JSON.stringify(
                    parsedData,
                    null,
                    2
                )
            );

        }

    } catch (error) {

        addMessage(
            "assistant",
            "Error: " +
            error.message
        );

    } finally {

        document.getElementById(
            "loading"
        ).innerText = "";

    }
}

sendButton.addEventListener(
    "click",
    sendMessage
);

document
.getElementById("message")
.addEventListener(
    "keydown",
    event => {

        if (
            event.ctrlKey &&
            event.key === "Enter"
        ) {

            event.preventDefault();

            sendMessage();
        }
    }
);