const { IgApiClient } = require('instagram-private-api');

const ig = new IgApiClient();

let loggedInUser = null;

async function login() {
    if (loggedInUser) return;

    ig.state.generateDevice(process.env.IG_USERNAME);

    try {
        // Simulate pre-login flow
        await ig.simulate.preLoginFlow();
        loggedInUser = await ig.account.login(process.env.IG_USERNAME, process.env.IG_PASSWORD);
        // The same way as also the login, this will simulate the post-login flow as well
        process.nextTick(async () => await ig.simulate.postLoginFlow());
        console.log('Logged in to Instagram as', loggedInUser.username);
    } catch (error) {
        console.error('Instagram login failed:', error);
        throw new Error('Instagram login failed');
    }
}

async function getStories(username) {
    if (!loggedInUser) await login();

    try {
        const targetUser = await ig.user.searchExact(username);
        const reelsFeed = ig.feed.userStory(targetUser.pk);
        const stories = await reelsFeed.items();

        return stories.map(story => {
            const mediaUrl = story.video_versions?.length > 0
                ? story.video_versions[0].url
                : story.image_versions2.candidates[0].url;

            return {
                id: story.id,
                type: story.media_type === 2 ? 'video' : 'image',
                url: mediaUrl,
                takenAt: story.taken_at,
                thumbnail: story.image_versions2.candidates[0].url
            };
        });
    } catch (error) {
        console.error('Error getting stories for', username, error);
        throw error;
    }
}

module.exports = {
    login,
    getStories
};
