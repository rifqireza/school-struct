import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, GraduationCap, UserCheck, BookOpen, User, Info, Edit2, Check, X, Plus, Trash2 } from 'lucide-react';

interface OrgNodeData {
  id: string;
  role: string;
  name: string;
  variant?: 'primary' | 'secondary' | 'yellow';
  iconType?: 'principal' | 'committee' | 'teacher' | 'book';
}

interface OrgNodeProps {
  data: OrgNodeData;
  delay?: number;
  isEditingGlobal: boolean;
  onUpdate: (id: string, name: string, role: string) => void;
  onDelete?: (id: string) => void;
}

const OrgNodeSymbol = ({ type, className }: { type?: string, className?: string }) => {
  switch (type) {
    case 'principal': return <GraduationCap className={className} style={{ color: '#16a34a' }} />;
    case 'committee': return <UserCheck className={className} style={{ color: '#ca8a04' }} />;
    case 'teacher': return <Users className={className} style={{ color: '#22c55e' }} />;
    case 'book': return <BookOpen className={className} style={{ color: '#22c55e' }} />;
    default: return <User className={className} style={{ color: '#94a3b8' }} />;
  }
};

const OrgNode = ({ data, delay = 0, isEditingGlobal, onUpdate, onDelete }: OrgNodeProps) => {
  const [isEditingLocal, setIsEditingLocal] = useState(false);
  const [editName, setEditName] = useState(data.name);
  const [editRole, setEditRole] = useState(data.role);

  const bgHex = {
    primary: '#16a34a',
    secondary: '#22c55e',
    yellow: '#facc15',
  }[data.variant || 'primary'];

  const textColorClass = data.variant === 'yellow' ? 'text-slate-900' : 'text-white';

  const handleSave = () => {
    onUpdate(data.id, editName, editRole);
    setIsEditingLocal(false);
  };

  const handleCancel = () => {
    setEditName(data.name);
    setEditRole(data.role);
    setIsEditingLocal(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="relative flex flex-col w-64 shadow-lg border border-slate-200 overflow-hidden group bg-white"
    >
      {isEditingGlobal && !isEditingLocal && (
        <div className="absolute top-2 right-2 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
          <button 
            onClick={() => setIsEditingLocal(true)}
            className="p-1.5 bg-blue-500 text-white rounded shadow-md hover:bg-blue-600"
          >
            <Edit2 className="w-3 h-3" />
          </button>
          {onDelete && (
            <button 
              onClick={() => onDelete(data.id)}
              className="p-1.5 bg-red-500 text-white rounded shadow-md hover:bg-red-600"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          )}
        </div>
      )}

      <div className="flex">
        <div className="w-12 bg-white flex items-center justify-center border-r border-slate-100">
          <OrgNodeSymbol type={data.iconType} className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <div 
            style={{ backgroundColor: bgHex }}
            className={`${textColorClass} px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider`}
          >
            {isEditingLocal ? (
              <input 
                value={editRole}
                onChange={(e) => setEditRole(e.target.value)}
                className="bg-black/10 w-full outline-none px-1 rounded"
              />
            ) : data.role}
          </div>
          <div className="bg-white px-3 py-2 text-sm font-semibold text-slate-800 min-h-[3.5rem] flex items-center leading-tight">
            {isEditingLocal ? (
              <div className="w-full flex flex-col space-y-2">
                <textarea 
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full border p-1 text-xs font-normal focus:ring-1 focus:ring-blue-500 outline-none rounded"
                  rows={2}
                />
                <div className="flex justify-end space-x-1">
                  <button onClick={handleCancel} className="p-1 text-red-500 hover:bg-red-50 rounded"><X className="w-3 h-3" /></button>
                  <button onClick={handleSave} className="p-1 text-green-500 hover:bg-green-50 rounded"><Check className="w-3 h-3" /></button>
                </div>
              </div>
            ) : data.name}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const ConnectionLine = ({ type = 'command', className = '' }: { type?: 'command' | 'coordination', className?: string }) => {
  return (
    <div className={`flex justify-center ${className}`}>
      <div 
        style={{ borderColor: type === 'command' ? '#1e293b' : '#94a3b8' }}
        className={`h-8 border-l-2 ${type === 'command' ? '' : 'border-dashed'}`} 
      />
    </div>
  );
};

export default function App() {
  const [isEditing, setIsEditing] = useState(false);
  
  const [principal, setPrincipal] = useState<OrgNodeData>({ 
    id: 'principal', 
    role: 'Kepala Sekolah', 
    name: 'Syamlan, S.Pd.SD',
    variant: 'primary',
    iconType: 'principal'
  });

  const [committee, setCommittee] = useState<OrgNodeData>({ 
    id: 'committee', 
    role: 'Ketua Komite', 
    name: 'Antonius',
    variant: 'yellow',
    iconType: 'committee'
  });

  const [teachers, setTeachers] = useState<OrgNodeData[]>([
    { id: 't1', role: 'Wali Kelas 1', name: 'Sofia', variant: 'secondary', iconType: 'teacher' },
    { id: 't2', role: 'Wali Kelas 2', name: 'Rambu Eri', variant: 'secondary', iconType: 'teacher' },
    { id: 't3', role: 'Wali Kelas 3', name: 'Jekson', variant: 'secondary', iconType: 'teacher' },
    { id: 't4', role: 'Wali Kelas 4', name: 'Petrus', variant: 'secondary', iconType: 'teacher' },
    { id: 't5', role: 'Wali Kelas 5', name: 'Eta Lemba', variant: 'secondary', iconType: 'teacher' },
    { id: 't6', role: 'Wali Kelas 6', name: 'Daniel', variant: 'secondary', iconType: 'teacher' },
    { id: 't7', role: 'Guru Agama', name: 'Ester', variant: 'secondary', iconType: 'book' },
  ]);

  const updateNode = (id: string, name: string, role: string) => {
    if (id === 'principal') setPrincipal(prev => ({ ...prev, name, role }));
    else if (id === 'committee') setCommittee(prev => ({ ...prev, name, role }));
    else {
      setTeachers(prev => prev.map(t => t.id === id ? { ...t, name, role } : t));
    }
  };

  const deleteTeacher = (id: string) => {
    setTeachers(prev => prev.filter(t => t.id !== id));
  };

  const addTeacher = () => {
    const id = `t${Date.now()}`;
    setTeachers(prev => [...prev, { 
      id, 
      role: 'Role Baru', 
      name: 'Nama Baru', 
      variant: 'secondary', 
      iconType: 'teacher' 
    }]);
  };

  return (
    <div style={{ backgroundColor: '#f1f5f9' }} className="min-h-screen flex flex-col items-center">
      {/* Floating Control Button */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col space-y-4">
        {isEditing && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={addTeacher}
            style={{ backgroundColor: '#3b82f6' }}
            className="flex items-center space-x-2 text-white px-6 py-3 rounded-full shadow-2xl transition-all duration-200 active:scale-95 group"
            title="Tambah Guru"
          >
            <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
            <span className="font-bold tracking-wide uppercase text-sm">Tambah</span>
          </motion.button>
        )}
        <button
          onClick={() => setIsEditing(!isEditing)}
          style={{ backgroundColor: isEditing ? '#dc2626' : '#16a34a' }}
          className="flex items-center space-x-2 text-white px-6 py-3 rounded-full shadow-2xl transition-all duration-200 active:scale-95 group"
          title={isEditing ? 'Selesai Edit' : 'Edit Struktur'}
        >
          {isEditing ? <Check className="w-5 h-5" /> : <Edit2 className="w-5 h-5" />}
          <span className="font-bold tracking-wide uppercase text-sm">
            {isEditing ? 'Selesai' : 'Edit Struktur'}
          </span>
        </button>
      </div>

      <div 
        style={{ backgroundColor: '#f8fafc' }}
        className="w-full min-h-screen flex flex-col items-center p-4 md:p-8"
      >
        {/* Header Banner */}
        <header 
          style={{ background: 'linear-gradient(to right, #15803d, #16a34a)' }}
          className="w-full max-w-6xl shadow-xl rounded-t-xl overflow-hidden mb-12 border-b-4 border-orange-500"
        >
          <div className="px-8 py-6 flex flex-col items-center text-center text-white">
            <div className="bg-white/20 p-3 rounded-full mb-4">
              <GraduationCap className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl md:text-5xl font-display font-black tracking-tighter mb-2">
              STRUKTUR ORGANISASI SEKOLAH
            </h1>
            <p className="text-sm opacity-90 font-medium tracking-widest uppercase">
              Membangun Karakter Melalui Pendidikan Berkualitas
            </p>
          </div>
        </header>

        {/* Organizational Tree */}
        <main className="w-full max-w-6xl flex flex-col items-center space-y-0 pb-20">
          
          {/* Top Level: Kepala Sekolah */}
          <div className="relative flex flex-col items-center w-full mb-8">
            <OrgNode 
              data={principal}
              isEditingGlobal={isEditing}
              onUpdate={updateNode}
            />
            
            {/* Advisory Nodes (Side) */}
            <div className="absolute top-1/2 -translate-y-1/2 right-0 md:right-4 lg:right-24 hidden sm:block">
               <div className="flex items-center">
                  <div style={{ borderColor: '#94a3b8' }} className="w-8 md:w-16 h-[2px] border-t-2 border-dashed"></div>
                  <OrgNode 
                    data={committee}
                    delay={0.2}
                    isEditingGlobal={isEditing}
                    onUpdate={updateNode}
                  />
               </div>
            </div>
          </div>

          {/* Vertical Line */}
          <div className="flex flex-col items-center w-full">
             <div style={{ backgroundColor: '#1e293b' }} className="w-[2px] h-12"></div>
             <div style={{ backgroundColor: '#1e293b' }} className="w-[85%] h-[2px]"></div>
          </div>

          {/* Bottom Level: Teachers & Staff Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6 w-full p-8 px-12">
            <AnimatePresence mode="popLayout">
              {teachers.map((item, idx) => (
                <motion.div 
                  key={item.id} 
                  layout 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex flex-col items-center"
                >
                  <ConnectionLine />
                  <OrgNode 
                    data={item}
                    isEditingGlobal={isEditing}
                    onUpdate={updateNode}
                    onDelete={deleteTeacher}
                    delay={0.1}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Legend */}
          <div 
            style={{ 
              backgroundColor: '#ffffff',
              borderColor: '#e2e8f0',
            }}
            className="mt-16 self-start p-4 border shadow-sm rounded-lg flex flex-col space-y-2 ml-4"
          >
            <div 
              style={{ borderColor: '#f1f5f9' }}
              className="flex items-center space-x-3 text-xs font-bold uppercase tracking-widest border-b pb-2 mb-1"
            >
              <Info className="w-4 h-4" style={{ color: '#64748b' }} />
              <span style={{ color: '#64748b' }}>Keterangan</span>
            </div>
            <div className="flex items-center space-x-2 text-xs" style={{ color: '#475569' }}>
              <div style={{ backgroundColor: '#1e293b' }} className="w-8 h-[2px]"></div>
              <span>Garis Komando</span>
            </div>
            <div className="flex items-center space-x-2 text-xs" style={{ color: '#475569' }}>
              <div style={{ borderColor: '#94a3b8' }} className="w-8 h-[2px] border-t-2 border-dashed"></div>
              <span>Garis Koordinasi</span>
            </div>
          </div>
        </main>

        <footer 
          style={{ borderColor: '#e2e8f0' }}
          className="mt-auto py-8 text-xs font-medium border-t w-full text-center"
        >
          <span style={{ color: '#94a3b8' }}>© 2024 Sistem Informasi Sekolah • Profesional Design</span>
        </footer>
      </div>
    </div>
  );
}
