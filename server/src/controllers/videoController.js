const pool = require('../config/db');

const addVideo = async (req, res) => {
  try {
    const { course_id, title, description, video_url, duration, order_index } = req.body;

    if (!course_id || !title || !video_url) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const result = await pool.query(
      `INSERT INTO videos (course_id, title, description, video_url, duration, order_index)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [course_id, title, description, video_url, duration || '0:00', order_index || 0]
    );

    res.status(201).json({ message: 'Video added successfully', video: result.rows[0] });
  } catch (error) {
    console.error('Add video error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

const updateVideo = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, video_url, duration, order_index } = req.body;

    const updates = [];
    const params = [];
    let paramCount = 1;

    if (title !== undefined) {
      updates.push(`title = $${paramCount++}`);
      params.push(title);
    }
    if (description !== undefined) {
      updates.push(`description = $${paramCount++}`);
      params.push(description);
    }
    if (video_url !== undefined) {
      updates.push(`video_url = $${paramCount++}`);
      params.push(video_url);
    }
    if (duration !== undefined) {
      updates.push(`duration = $${paramCount++}`);
      params.push(duration);
    }
    if (order_index !== undefined) {
      updates.push(`order_index = $${paramCount++}`);
      params.push(order_index);
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    params.push(id);
    const query = `UPDATE videos SET ${updates.join(', ')} WHERE id = $${paramCount} RETURNING *`;

    const result = await pool.query(query, params);

    res.json({ message: 'Video updated successfully', video: result.rows[0] });
  } catch (error) {
    console.error('Update video error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

const deleteVideo = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query('DELETE FROM videos WHERE id = $1', [id]);

    res.json({ message: 'Video deleted successfully' });
  } catch (error) {
    console.error('Delete video error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

const addResource = async (req, res) => {
  try {
    const { course_id, title, file_url, file_type } = req.body;

    if (!course_id || !title || !file_url) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const result = await pool.query(
      `INSERT INTO resources (course_id, title, file_url, file_type)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [course_id, title, file_url, file_type || 'pdf']
    );

    res.status(201).json({ message: 'Resource added successfully', resource: result.rows[0] });
  } catch (error) {
    console.error('Add resource error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

const deleteResource = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query('DELETE FROM resources WHERE id = $1', [id]);

    res.json({ message: 'Resource deleted successfully' });
  } catch (error) {
    console.error('Delete resource error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = {
  addVideo,
  updateVideo,
  deleteVideo,
  addResource,
  deleteResource
};
