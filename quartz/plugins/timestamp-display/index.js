// Lava Pals
// prettifies timestaps inside of the document.

export function formatTimestamps() {
  const selector =
    "time[datetime], .bases-page code, .bases-text, .note-properties-object > code, .note-properties-text"
  for (const element of document.querySelectorAll(selector)) {
    if (element.children.length > 0) continue
    const raw = element.getAttribute("datetime") ?? element.textContent.trim()
    const timestamp = raw.startsWith('"') && raw.endsWith('"') ? raw.slice(1, -1) : raw
    const match = /^(\d{4})-(\d{2})-(\d{2})T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.exec(
      timestamp,
    )
    if (!match || Number.isNaN(Date.parse(timestamp))) continue

    // use the timestamp's own calendar date to avoid browser timezone shifts.
    let label = `${match[1]}/${match[2]}/${Number(match[3])}`

    const stampDate = new Date(timestamp);
    const nowDate = new Date();

    const stampTime = stampDate.getTime();
    const nowTime = nowDate.getTime();

    // ms -> minutes -> hours
    const hourDiff = Math.floor((nowTime - stampTime) / 1000 / 60 / 60);

    // ms -> minutes
    const minDiff = Math.floor((nowTime - stampTime) / 1000 / 60);

    console.log(minDiff);

    if (minDiff < 60) {
      const s = minDiff > 1 ? "s" : "";
      label = `${minDiff} second${s} ago`;
    } else if (hourDiff < 24 && hourDiff >= 1) {
      const s = hourDiff > 1 ? "s" : "";
      label = `${hourDiff} hour${s} ago`;
    }

    if (element.tagName === "TIME") {
      if (element.textContent !== label) element.textContent = label;
      element.title = timestamp;
    } else {
      const time = document.createElement("time");
      time.dateTime = timestamp;
      time.title = timestamp;
      time.textContent = label;
      element.replaceWith(time);
    }
  }
}

/** @type {import("@quartz-community/types").QuartzComponentConstructor} */
export const TimestampDisplay = () => {
  const Component = () => null
  Component.afterDOMLoaded = `
    (() => {
      const format = ${formatTimestamps.toString()};
      document.addEventListener("nav", format);
      document.addEventListener("render", format);
      format();
    })();
  `
  return Component
}
