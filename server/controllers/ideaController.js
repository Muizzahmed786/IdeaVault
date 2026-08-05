import Idea from '../models/ideaModel.js';

// @desc    Create a new idea
// @route   POST /api/ideas
// @access  Private
export const createIdea = async (req, res) => {
  try {
    const { title, description, tags, category, priority, status } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' });
    }

    // Process tags into an array of strings
    let processedTags = [];
    if (Array.isArray(tags)) {
      processedTags = tags.map((t) => t.trim().toLowerCase()).filter(Boolean);
    } else if (typeof tags === 'string' && tags.trim().length > 0) {
      processedTags = tags
        .split(',')
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean);
    }

    const idea = await Idea.create({
      user: req.user._id,
      title: title.trim(),
      description: description.trim(),
      tags: processedTags,
      category: category ? category.trim() : 'General',
      priority: priority || 'Medium',
      status: status || 'Draft',
    });

    return res.status(201).json({
      message: 'Idea created successfully',
      idea,
    });
  } catch (error) {
    console.error('Create Idea Error:', error);
    return res.status(500).json({ message: 'Server error creating idea', error: error.message });
  }
};

// @desc    Get all ideas for logged in user (with optional search/filters)
// @route   GET /api/ideas
// @access  Private
export const getIdeas = async (req, res) => {
  try {
    const { search, category, priority, status, tag, sort } = req.query;

    const query = { user: req.user._id };

    // Search filter
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } },
      ];
    }

    // Category filter
    if (category && category !== 'All') {
      query.category = category;
    }

    // Priority filter
    if (priority && priority !== 'All') {
      query.priority = priority;
    }

    // Status filter
    if (status && status !== 'All') {
      query.status = status;
    }

    // Tag filter
    if (tag) {
      query.tags = tag.toLowerCase();
    }

    // Sort order
    let sortOptions = { createdAt: -1 }; // default newest first
    if (sort === 'oldest') {
      sortOptions = { createdAt: 1 };
    } else if (sort === 'title_asc') {
      sortOptions = { title: 1 };
    } else if (sort === 'title_desc') {
      sortOptions = { title: -1 };
    }

    let ideas = await Idea.find(query).sort(sortOptions);

    // Custom priority sorting if requested
    if (sort === 'priority_desc') {
      const priorityMap = { High: 3, Medium: 2, Low: 1 };
      ideas.sort((a, b) => (priorityMap[b.priority] || 0) - (priorityMap[a.priority] || 0));
    } else if (sort === 'priority_asc') {
      const priorityMap = { High: 3, Medium: 2, Low: 1 };
      ideas.sort((a, b) => (priorityMap[a.priority] || 0) - (priorityMap[b.priority] || 0));
    }

    // Also get overall counts for dashboard statistics
    const allUserIdeas = await Idea.find({ user: req.user._id });
    const stats = {
      total: allUserIdeas.length,
      draft: allUserIdeas.filter((i) => i.status === 'Draft').length,
      inProgress: allUserIdeas.filter((i) => i.status === 'In Progress').length,
      completed: allUserIdeas.filter((i) => i.status === 'Completed').length,
      archived: allUserIdeas.filter((i) => i.status === 'Archived').length,
      highPriority: allUserIdeas.filter((i) => i.priority === 'High').length,
    };

    return res.status(200).json({
      count: ideas.length,
      stats,
      ideas,
    });
  } catch (error) {
    console.error('Get Ideas Error:', error);
    return res.status(500).json({ message: 'Server error fetching ideas', error: error.message });
  }
};

// @desc    Get single idea by ID
// @route   GET /api/ideas/:id
// @access  Private
export const getIdeaById = async (req, res) => {
  try {
    const idea = await Idea.findById(req.params.id);

    if (!idea) {
      return res.status(404).json({ message: 'Idea not found' });
    }

    // Check ownership
    if (idea.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to access this idea' });
    }

    return res.status(200).json({ idea });
  } catch (error) {
    console.error('Get Idea By ID Error:', error);
    return res.status(500).json({ message: 'Server error fetching idea', error: error.message });
  }
};

// @desc    Update an idea
// @route   PUT /api/ideas/:id
// @access  Private
export const updateIdea = async (req, res) => {
  try {
    const idea = await Idea.findById(req.params.id);

    if (!idea) {
      return res.status(404).json({ message: 'Idea not found' });
    }

    // Check ownership
    if (idea.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to modify this idea' });
    }

    const { title, description, tags, category, priority, status } = req.body;

    if (title !== undefined) idea.title = title.trim();
    if (description !== undefined) idea.description = description.trim();
    if (category !== undefined) idea.category = category.trim();
    if (priority !== undefined) idea.priority = priority;
    if (status !== undefined) idea.status = status;

    if (tags !== undefined) {
      if (Array.isArray(tags)) {
        idea.tags = tags.map((t) => t.trim().toLowerCase()).filter(Boolean);
      } else if (typeof tags === 'string') {
        idea.tags = tags
          .split(',')
          .map((t) => t.trim().toLowerCase())
          .filter(Boolean);
      }
    }

    const updatedIdea = await idea.save();

    return res.status(200).json({
      message: 'Idea updated successfully',
      idea: updatedIdea,
    });
  } catch (error) {
    console.error('Update Idea Error:', error);
    return res.status(500).json({ message: 'Server error updating idea', error: error.message });
  }
};

// @desc    Delete an idea
// @route   DELETE /api/ideas/:id
// @access  Private
export const deleteIdea = async (req, res) => {
  try {
    const idea = await Idea.findById(req.params.id);

    if (!idea) {
      return res.status(404).json({ message: 'Idea not found' });
    }

    // Check ownership
    if (idea.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this idea' });
    }

    await idea.deleteOne();

    return res.status(200).json({
      message: 'Idea deleted successfully',
      id: req.params.id,
    });
  } catch (error) {
    console.error('Delete Idea Error:', error);
    return res.status(500).json({ message: 'Server error deleting idea', error: error.message });
  }
};
