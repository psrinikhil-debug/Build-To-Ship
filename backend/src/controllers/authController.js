const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { supabase } = require('../config/supabase');

const generateToken = (userId) => {
  const secret = process.env.JWT_SECRET || 'super_secret_jwt_key_insight_ai_2026_change_me_in_production';
  return jwt.sign({ userId }, secret, { expiresIn: '7d' });
};

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const cleanEmail = (email || '').trim().toLowerCase();

    // Use Supabase if configured
    if (supabase) {
      const { data: existingUser, error: checkErr } = await supabase
        .from('app_users')
        .select('*')
        .eq('email', cleanEmail)
        .maybeSingle();

      if (checkErr) {
        console.error('[Auth Controller Supabase] User check error:', checkErr.message);
        return res.status(500).json({ error: checkErr.message });
      }

      if (existingUser) {
        return res.status(400).json({ error: 'An account with this email address already exists.' });
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      const { data: newUser, error: createErr } = await supabase
        .from('app_users')
        .insert([
          {
            name: name.trim(),
            email: cleanEmail,
            password_hash: hashedPassword,
          },
        ])
        .select()
        .single();

      if (createErr) {
        console.error('[Auth Controller Supabase] Create user error:', createErr.message);
        return res.status(500).json({ error: createErr.message });
      }

      const token = generateToken(newUser.id);

      return res.status(201).json({
        message: 'User registered successfully',
        token,
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
        },
      });
    }

    // Fallback to Mongoose
    const existingUser = await User.findOne({ email: cleanEmail });
    if (existingUser) {
      return res.status(400).json({ error: 'An account with this email address already exists.' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email: cleanEmail,
      password: hashedPassword,
    });

    const token = generateToken(user._id);

    return res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error('[Auth Controller] Register Error:', error);
    return res.status(500).json({ error: error.message || 'Server error during registration' });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const cleanEmail = (email || '').trim().toLowerCase();

    // Use Supabase if configured
    if (supabase) {
      const { data: user, error: userErr } = await supabase
        .from('app_users')
        .select('*')
        .eq('email', cleanEmail)
        .maybeSingle();

      if (userErr) {
        console.error('[Auth Controller Supabase] Login query error:', userErr.message);
        return res.status(500).json({ error: userErr.message });
      }

      if (!user) {
        return res.status(401).json({ error: 'Invalid email or password.' });
      }

      if (!user.password_hash) {
        return res.status(401).json({ error: 'Invalid email or password.' });
      }

      const isMatch = await bcrypt.compare(password, user.password_hash);
      if (!isMatch) {
        return res.status(401).json({ error: 'Invalid email or password.' });
      }

      const token = generateToken(user.id);

      return res.status(200).json({
        message: 'Login successful',
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      });
    }

    // Fallback to Mongoose
    const user = await User.findOne({ email: cleanEmail }).select('+password');
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const token = generateToken(user._id);

    return res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error('[Auth Controller] Login Error:', error);
    return res.status(500).json({ error: error.message || 'Server error during login' });
  }
};

const getMe = async (req, res) => {
  try {
    if (supabase) {
      const { data: user, error } = await supabase
        .from('app_users')
        .select('id, name, email')
        .eq('id', req.userId)
        .maybeSingle();

      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      return res.status(200).json({ user });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    return res.status(200).json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    return res.status(500).json({ error: 'Server error fetching user profile' });
  }
};

module.exports = {
  register,
  login,
  getMe,
};
