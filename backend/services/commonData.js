const newsModel = require("../models/News");
const categoryModel = require("../models/Category");
const settingModel = require("../models/Settings");
const NodeCache = require("node-cache");

const cache = new NodeCache();

const clearCommonDataCache = () => {
    cache.del(["latestNewsCache", "categoriesCache", "settingCache"]);
};

const getCommonData = async () => {
    try{
        let latestNews = cache.get("latestNewsCache");
        let categories = cache.get("categoriesCache");
        let setting = cache.get("settingCache");

        if(!latestNews){
            latestNews = await newsModel.find()
                .populate("category", { name: 1, slug: 1 })
                .populate("author", "fullname")
                .sort({ createdAt: -1 })
                .limit(5)
                .lean();

            cache.set("latestNewsCache", latestNews, 60 * 60);
        }

        if(!categories){
            const categoryInUse = await newsModel.distinct("category");
            categories = await categoryModel.find({
                _id: { $in: categoryInUse }
            }).lean();

            cache.set("categoriesCache", categories, 60 * 60);
        }

        if(!setting){
            setting = await settingModel.findOne().lean();
            cache.set("settingCache", setting, 60 * 60);
        }

        return {
            latestNews,
            categories,
            setting
        };
    } catch(error){
        console.log(error.message);
    }
};

module.exports = getCommonData;
module.exports.clearCommonDataCache = clearCommonDataCache;