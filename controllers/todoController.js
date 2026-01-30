const supabase = require('../config/supabase');

exports.addTodo = async (req, res) => {
    const { title, description, userId } = req.body;
    if (!title || !userId) return res.status(400).json({ error: "Missing title or userId" });

    const { data, error } = await supabase
        .from('todos')
        .insert([{ title, description, user_id: userId }])
        .select();

    if (error) return res.status(400).json({ error: "User ID not found or database error" });
    res.status(201).json(data[0]);
};

exports.getMyTodos = async (req, res) => {
    const { userId } = req.params;
    const { data, error } = await supabase
        .from('todos')
        .select('*')
        .eq('user_id', userId);

    if (error) return res.status(400).json({ error: error.message });
    res.status(200).json(data);
};

exports.updateTodo = async (req, res) => {
    const { todoId } = req.params;
    const { title, description, is_completed } = req.body;

    const { data, error } = await supabase
        .from('todos')
        .update({ title, description, is_completed })
        .eq('id', todoId)
        .select();

    if (error) return res.status(400).json({ error: error.message });
    if (data.length === 0) return res.status(404).json({ error: "Todo not found" });
    
    res.status(200).json(data[0]);
};

exports.deleteTodo = async (req, res) => {
    const { todoId } = req.params;
    const { error } = await supabase.from('todos').delete().eq('id', todoId);

    if (error) return res.status(400).json({ error: error.message });
    res.status(200).json({ message: "Todo deleted" });
};