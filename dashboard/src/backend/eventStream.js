import conf from "../conf/index.js";

const startEventStream = () => {

    const eventSource = new EventSource(`${conf.listenerURL}/events`);

    return eventSource;
}

export {
    startEventStream
}