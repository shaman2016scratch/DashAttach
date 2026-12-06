import { getOffset, getLimit } from "./src/help/apis.js"
import { DashAttachData, setDashAttachData } from "./src/help/data.js"
import { pkg } from "./src/help/lib.js"
import auth from "./src/components/auth.js"
import info from "./src/components/information.js"
import actions from "./src/components/actions.js"
import dbp from "./src/components/dbp.js"
import avatarFrames from "./src/components/avatar-frames.js"
import dev from "./src/components/dev/index.js"

const DashAttach = {
    featuredProjects: async (offset, limit) => {
        offset = getOffset(offset)
        limit = getLimit(limit)
        const result = await (await fetch(`https://${DashAttachData.apiUrl}/featured/projects?offset=${offset}&limit=${limit}`)).json()
        return result.projects
    },
    auth,
    info,
    actions: actions.profile,
    dev,
    search: {
        projects: async (q, offset, limit) => {
            offset = getOffset(offset)
            limit = getLimit(limit)
            const result = await (await fetch(`https://${DashAttachData.apiUrl}/search/projects?offset=${offset}&limit=${limit}&q=${q}`)).json()
            return result.results
        },
        projectsCount: async (q) => {
            const result = await (await fetch(`https://${DashAttachData.apiUrl}/search/projects?q=${q}`)).json()
            return result.total
        },
        studios: async (q, offset, limit) => {
            offset = getOffset(offset)
            limit = getLimit(limit)
            const result = await (await fetch(`https://${DashAttachData.apiUrl}/search/studios?offset=${offset}&limit=${limit}&q=${q}`)).json()
            return result.results
        },
        studiosCount: async (q, offset, limit) => {
            const result = await (await fetch(`https://${DashAttachData.apiUrl}/search/studios?offset=${offset}&limit=${limit}&q=${q}`)).json()
            return result.total
        }
    },
    setProxy: (url) => {
        let cacheDashAttachData = DashAttachData
        cacheDashAttachData.apiUrl = url
        cacheDashAttachData.useProxy = true
        setDashAttachData(cacheDashAttachData)
    },
    dbp,
    library: {
        name: pkg.name,
        version: pkg.version,
        author: pkg.author,
        license: pkg.license
    },
    fetch: async (path, json) => {
        if (json) {
            const req = await fetch(`https://${DashAttachData.apiUrl}${path}`, json)
            const res = await req.json()
            return res
        } else {
            const req = await fetch(`https://${DashAttachData.apiUrl}${path}`)
            const res = await req.json()
            return res
        }
    },
    removeProxy: (url) => {
        let cacheDashAttachData = DashAttachData
        cacheDashAttachData.apiUrl = DashAttachData.originalApiUrl
        cacheDashAttachData.useProxy = false
        setDashAttachData(cacheDashAttachData)
    },
    featuredStudios: async (offset, limit) => {
        offset = getOffset(offset)
        limit = getLimit(limit)
        const result = await (await fetch(`https://${DashAttachData.apiUrl}/featured/studios?offset=${offset}&limit=${limit}`)).json()
        return result.studios
    },
    latestProjects: async (offset, limit) => {
        offset = getOffset(offset)
        limit = getLimit(limit)
        const result = await (await fetch(`https://${DashAttachData.apiUrl}/projects/latest?offset=${offset}&limit=${limit}`)).json()
        return result.projects
    },
    avatarFrames
}

export default DashAttach
