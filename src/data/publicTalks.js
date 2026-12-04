// Talks the site may show: delivered (completed) only.
// Upcoming (accepted) talks, submissions and every other pipeline status
// in talks.json stay off the site.
const talks = require('./talks.json');

const PUBLIC_STATUSES = ['completed'];

module.exports = talks.filter(t => PUBLIC_STATUSES.includes(t.status));
