import { getDashAvatarFrames, DashFetch } from "../help/apis.js";
import { DashAttachData, setDashAttachData } from "../help/data.js";

const avatarFrames = {
    list: async () => {
        const f = await getDashAvatarFrames()
        return f.avatarFrames
    },
    getUrl: (FrameId) => {
        return `https://${DashAttachData.apiUrl}/avatar-frames/${FrameId}`
    },
    getDataById: async (FrameId) => {
        const f = await getDashAvatarFrames()
        return f.avatarFrames[FrameId]
    }
}

export default avatarFrames