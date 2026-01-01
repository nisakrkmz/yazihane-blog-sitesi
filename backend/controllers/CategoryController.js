const Category = require("../models/Category");
const Post = require("../models/Post");
const User = require("../models/User");
const { slugify } = require("../utils/slugify");
const { Sequelize } = require("sequelize");

exports.createCategory=async(req,res)=>{
    try{
        const {name}=req.body;

        const category =await Category.create({
            name,
            slug:slugify(name),
        });
        res.status(201).json(category);
    
    }
    catch(err)
    {
        res.status(500).json({error:err.message});
    }
};

exports.getCategories=async(req,res)=>{
    try{
        const categories =await Category.findAll();
        res.json(categories);
    }
    catch(err)
    {
        res.status(500).json({error:err.message});
    }
};

exports.getCategory=async(req,res)=>{
    try{
        const category =await Category.findOne({
            where:{ slug:req.params.slug}
        });

        if(!category) return res.status(404).json({error:"Kategori bulunamadı"});
        res.json(category);
    
    }catch(err){
        res.status(500).json({error:err.message});
    }
};

exports.updateCategory=async(req,res)=>{
    try{
        const category =await Category.findOne({
            where:{ slug:req.params.slug}
        });

        if(!category) return res.status(404).json({error:"Kategori bulunamadı"});
        category.name=req.body.name || category.name;
        category.slug=slugify(category.name);

        await category.save();

        res.json(category);
    
    }
    catch(err)
    {
        res.status(500).json({error:err.message});
    }
};

exports.deleteCategory = async (req, res) => {
  try {
    const category = await Category.findOne({
      where: { slug: req.params.slug }
    });

    if (!category) return res.status(404).json({ message: "Kategori yok" });

    await category.destroy();

    res.json({ message: "Kategori silindi" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Kategoriye göre postları listele
exports.getPostsByCategory = async (req, res) => {
  try {
    const category = await Category.findOne({
      where: { slug: req.params.slug }
    });

    if (!category) return res.status(404).json({ error: "Kategori bulunamadı" });

    const posts = await Post.findAll({
      include: [
        { model: User, attributes: ["id", "username"] },
        {
          model: Category,
          where: { id: category.id },
          attributes: [],
          through: { attributes: [] }
        }
      ],
      attributes: {
        include: [
          [
            Sequelize.literal(`(
              SELECT COUNT(*)
              FROM PostLikes AS PostLike
              WHERE PostLike.postId = Post.id
            )`),
            "likesCount",
          ],
          [
            Sequelize.literal(`(
              SELECT COUNT(*)
              FROM Comments AS Comment
              WHERE Comment.postId = Post.id
            )`),
            "commentsCount",
          ],
        ],
      },
    });

    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};