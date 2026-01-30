const supabase = require('../config/supabase');

exports.signup = async (req, res) => {
    const { name, email, password } = req.body;
    
    if (!name || !email || !password) {
        return res.status(400).json({ error: "All fields are required" });
    }

    const { data, error } = await supabase
        .from('users')
        .insert([{ name, email, password }]) 
        .select();

    if (error) {
        if (error.code === '23505') return res.status(400).json({ error: "Email already exists" });
        return res.status(400).json({ error: error.message });
    }
    res.status(201).json(data[0]);
};

exports.deleteUser = async (req, res) => {
    const { id } = req.params;
    const { error } = await supabase.from('users').delete().eq('id', id);

    if (error) return res.status(400).json({ error: error.message });
    res.status(200).json({ message: "User and their todos deleted successfully (Cascade)" });
};