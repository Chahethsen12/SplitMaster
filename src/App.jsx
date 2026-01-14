// import React, { useState, useEffect } from 'react';
// import { Copy, Check, Scissors, Sun, Moon, Settings, X, ChevronRight } from 'lucide-react';

// // --- Logic (Same as before) ---
// const smartSplit = (text, limit) => {
//   const words = text.trim().split(/\s+/);
//   const chunks = [];
//   let currentChunk = [];
//   let currentCount = 0;

//   for (let i = 0; i < words.length; i++) {
//     const word = words[i];
//     currentChunk.push(word);
//     currentCount++;

//     if (currentCount >= limit) {
//       if (/[.!?]$/.test(word)) {
//         chunks.push(currentChunk.join(" "));
//         currentChunk = [];
//         currentCount = 0;
//       } else if (currentCount >= limit + (limit * 0.1)) {
//         chunks.push(currentChunk.join(" "));
//         currentChunk = [];
//         currentCount = 0;
//       }
//     }
//   }
//   if (currentChunk.length > 0) chunks.push(currentChunk.join(" "));
//   return chunks;
// };

// function App() {
//   // --- State ---
//   const [textInput, setTextInput] = useState("");
//   const [limit, setLimit] = useState(2000);
//   const [chunks, setChunks] = useState([]);
//   const [activeTab, setActiveTab] = useState("input");
//   const [status, setStatus] = useState("SYSTEM READY.");
//   const [copiedStates, setCopiedStates] = useState({});
//   const [darkMode, setDarkMode] = useState(true);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false); // New state for mobile drawer

//   // --- Theme Toggle ---
//   useEffect(() => {
//     const root = document.documentElement;
//     if (darkMode) {
//       root.classList.add('dark');
//       // Update browser meta theme color for mobile address bars
//       document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#111827');
//     } else {
//       root.classList.remove('dark');
//       document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#f3f4f6');
//     }
//   }, [darkMode]);

//   // --- Handlers ---
//   const handleProcess = () => {
//     if (!textInput.trim()) {
//       setStatus("ERROR: NO DATA.");
//       return;
//     }
//     const result = smartSplit(textInput, parseInt(limit) || 2000);
//     setChunks(result);
//     setCopiedStates({});
//     setActiveTab("output");
//     setStatus(`SPLIT COMPLETE: ${result.length} PARTS.`);
//     setMobileMenuOpen(false); // Close mobile drawer on success
//   };

//   const handleCopy = (content, index) => {
//     const total = chunks.length;
//     const payload = `[START PART ${index}/${total}]\n${content}\n[END PART ${index}/${total}]`;
//     navigator.clipboard.writeText(payload).then(() => {
//       setCopiedStates(prev => ({ ...prev, [index]: true }));
//       setStatus(`COPIED PART ${index}`);
//     });
//   };

//   // --- Components ---
  
//   // The Control Panel (Used in both Sidebar and Mobile Drawer)
//   const ControlPanel = () => (
//     <div className="space-y-6">
//       <div>
//         <label className="text-xs font-bold opacity-70 mb-2 block tracking-wider uppercase">Word Limit</label>
//         <div className="relative">
//           <input 
//             type="number" 
//             pattern="[0-9]*" // Triggers numeric keypad on mobile
//             value={limit}
//             onChange={(e) => setLimit(e.target.value)}
//             className={`w-full p-4 rounded-xl border font-mono text-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition-all
//               ${darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
//           />
//         </div>
//       </div>

//       <button 
//         onClick={handleProcess}
//         className="w-full bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white font-bold py-4 rounded-xl shadow-lg active:scale-95 transition-all flex justify-center items-center gap-2 text-lg">
//         <Scissors size={20} />
//         EXECUTE SPLIT
//       </button>

//       <div className="pt-6 border-t border-gray-700/20">
//          <button 
//            onClick={() => setDarkMode(!darkMode)}
//            className={`w-full flex items-center justify-between p-4 rounded-xl transition-all border
//              ${darkMode ? 'bg-gray-800 border-gray-700 hover:bg-gray-700' : 'bg-white border-gray-200 hover:bg-gray-50'}`}>
//            <span className="font-medium">Dark Mode</span>
//            {darkMode ? <Moon size={20} className="text-blue-400" /> : <Sun size={20} className="text-orange-400" />}
//          </button>
//       </div>
//     </div>
//   );

//   return (
//     <div className={`h-[100dvh] flex flex-col md:flex-row font-sans overflow-hidden transition-colors duration-300 
//       ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-100 text-gray-900'}`}>
      
//       {/* ============================== */}
//       {/* DESKTOP SIDEBAR (Hidden on Mobile) */}
//       {/* ============================== */}
//       <aside className={`hidden md:flex w-80 p-6 flex-col shadow-2xl z-20 
//         ${darkMode ? 'bg-gray-900 border-r border-gray-800' : 'bg-white border-r border-gray-200'}`}>
//         <div className="flex items-center gap-3 mb-10">
//           <div className="p-3 bg-red-600 rounded-xl shadow-lg shadow-red-900/20">
//             <Scissors className="w-6 h-6 text-white" />
//           </div>
//           <div>
//             <h1 className="text-xl font-bold tracking-tight">SPLIT MASTER</h1>
//             <p className="text-xs opacity-60 font-mono">PROMPT COMMANDER</p>
//           </div>
//         </div>
//         <ControlPanel />
//       </aside>

//       {/* ============================== */}
//       {/* MOBILE HEADER (Visible only on Mobile) */}
//       {/* ============================== */}
//       <header className={`md:hidden p-4 flex justify-between items-center z-30 border-b backdrop-blur-md sticky top-0
//         ${darkMode ? 'bg-gray-900/90 border-gray-800' : 'bg-white/90 border-gray-200'}`}>
//         <div className="flex items-center gap-2">
//           <div className="p-2 bg-red-600 rounded-lg">
//             <Scissors className="w-5 h-5 text-white" />
//           </div>
//           <span className="font-bold tracking-tight">SPLIT MASTER</span>
//         </div>
//         <button 
//           onClick={() => setMobileMenuOpen(true)}
//           className={`p-2 rounded-lg border transition-colors ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-100 border-gray-200'}`}>
//           <Settings size={20} />
//         </button>
//       </header>

//       {/* ============================== */}
//       {/* MOBILE SETTINGS DRAWER (Slide up) */}
//       {/* ============================== */}
//       {mobileMenuOpen && (
//         <div className="fixed inset-0 z-50 md:hidden flex items-end justify-center">
//           {/* Backdrop */}
//           <div 
//             className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
//             onClick={() => setMobileMenuOpen(false)}
//           />
          
//           {/* Drawer Content */}
//           <div className={`relative w-full max-w-lg rounded-t-3xl p-6 pb-10 shadow-2xl transform transition-transform animate-in slide-in-from-bottom duration-300
//             ${darkMode ? 'bg-gray-900 border-t border-gray-700' : 'bg-white border-t border-gray-200'}`}>
            
//             <div className="flex justify-between items-center mb-6">
//               <h2 className="text-lg font-bold">Configuration</h2>
//               <button onClick={() => setMobileMenuOpen(false)} className="p-2 opacity-60 hover:opacity-100">
//                 <X size={24} />
//               </button>
//             </div>
            
//             <ControlPanel />
//           </div>
//         </div>
//       )}

//       {/* ============================== */}
//       {/* MAIN CONTENT AREA */}
//       {/* ============================== */}
//       <main className="flex-1 flex flex-col relative overflow-hidden">
        
//         {/* Navigation Tabs (Mobile Optimized) */}
//         <div className={`flex border-b ${darkMode ? 'border-gray-800 bg-gray-900' : 'border-gray-200 bg-white'}`}>
//           <button 
//             onClick={() => setActiveTab('input')}
//             className={`flex-1 py-4 text-center text-sm font-bold tracking-wide transition-all border-b-2
//               ${activeTab === 'input' 
//                 ? 'border-red-500 text-red-500' 
//                 : 'border-transparent opacity-60'}`}>
//             INPUT
//           </button>
//           <button 
//             onClick={() => setActiveTab('output')}
//             className={`flex-1 py-4 text-center text-sm font-bold tracking-wide transition-all border-b-2 relative
//               ${activeTab === 'output' 
//                 ? 'border-red-500 text-red-500' 
//                 : 'border-transparent opacity-60'}`}>
//             OUTPUT
//             {chunks.length > 0 && (
//               <span className="absolute top-3 ml-2 w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
//             )}
//           </button>
//         </div>

//         {/* Content Container */}
//         <div className="flex-1 relative overflow-hidden">
          
//           {/* INPUT VIEW */}
//           <div className={`absolute inset-0 transition-transform duration-300 transform 
//             ${activeTab === 'input' ? 'translate-x-0' : '-translate-x-full'}`}>
//             <textarea
//               className={`w-full h-full p-6 resize-none focus:outline-none font-mono text-base leading-relaxed
//                 ${darkMode ? 'bg-gray-900 text-gray-300 placeholder-gray-700' : 'bg-gray-50 text-gray-800 placeholder-gray-400'}`}
//               placeholder="Paste your prompt here..."
//               value={textInput}
//               onChange={(e) => setTextInput(e.target.value)}
//             />
//           </div>

//           {/* OUTPUT VIEW */}
//           <div className={`absolute inset-0 transition-transform duration-300 transform bg-opacity-50
//             ${activeTab === 'output' ? 'translate-x-0' : 'translate-x-full'}
//             ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
            
//             <div className="h-full overflow-y-auto p-4 md:p-8 pb-20">
//               {chunks.length === 0 ? (
//                 <div className="h-full flex flex-col items-center justify-center opacity-30 gap-4">
//                   <Scissors size={64} strokeWidth={1} />
//                   <p className="font-mono text-sm">READY TO SPLIT</p>
//                 </div>
//               ) : (
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//                   {chunks.map((chunk, i) => {
//                     const index = i + 1;
//                     const isCopied = copiedStates[index];
                    
//                     return (
//                       <button
//                         key={index}
//                         onClick={() => handleCopy(chunk, index)}
//                         className={`group relative overflow-hidden rounded-xl p-6 text-left transition-all duration-200 shadow-md border
//                           ${isCopied 
//                             ? 'bg-green-600 border-green-500 text-white transform scale-[0.98]' 
//                             : darkMode 
//                               ? 'bg-gray-800 border-gray-700 hover:border-gray-500 text-gray-200' 
//                               : 'bg-white border-gray-200 hover:border-gray-300 text-gray-800'
//                           }`}
//                       >
//                         <div className="flex justify-between items-start mb-2">
//                           <span className="font-mono text-xs font-bold opacity-70">PART {index}</span>
//                           {isCopied ? <Check size={18} /> : <Copy size={18} className="opacity-50 group-hover:opacity-100" />}
//                         </div>
//                         <div className="text-sm font-mono opacity-60 truncate">
//                           {chunk.substring(0, 40)}...
//                         </div>
                        
//                         {/* Status Indicator Bar */}
//                         <div className={`absolute bottom-0 left-0 h-1 w-full transition-all
//                            ${isCopied ? 'bg-white/30' : 'bg-red-500/0 group-hover:bg-red-500'}`} 
//                         />
//                       </button>
//                     );
//                   })}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Global Status Footer */}
//         <div className={`py-2 px-4 text-xs font-mono font-bold tracking-widest uppercase text-center border-t
//           ${darkMode ? 'bg-gray-950 border-gray-800' : 'bg-gray-200 border-gray-300'}
//           ${status.includes("ERROR") ? "text-red-500" : "text-green-500"}`}>
//           {`// ${status}`}
//         </div>
//       </main>
//     </div>
//   );
// }

// export default App;


import React, { useState, useEffect } from 'react';
import { 
  Copy, Check, Scissors, Sun, Moon, Settings, X, 
  Github, Linkedin, Download, Monitor 
} from 'lucide-react';

// --- Logic (Same as before) ---
const smartSplit = (text, limit) => {
  const words = text.trim().split(/\s+/);
  const chunks = [];
  let currentChunk = [];
  let currentCount = 0;

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    currentChunk.push(word);
    currentCount++;

    if (currentCount >= limit) {
      if (/[.!?]$/.test(word)) {
        chunks.push(currentChunk.join(" "));
        currentChunk = [];
        currentCount = 0;
      } else if (currentCount >= limit + (limit * 0.1)) {
        chunks.push(currentChunk.join(" "));
        currentChunk = [];
        currentCount = 0;
      }
    }
  }
  if (currentChunk.length > 0) chunks.push(currentChunk.join(" "));
  return chunks;
};

function App() {
  // --- State ---
  const [textInput, setTextInput] = useState("");
  const [limit, setLimit] = useState(2000);
  const [chunks, setChunks] = useState([]);
  const [activeTab, setActiveTab] = useState("input");
  const [status, setStatus] = useState("SYSTEM READY.");
  const [copiedStates, setCopiedStates] = useState({});
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // --- Theme Toggle ---
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#111827');
    } else {
      root.classList.remove('dark');
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#f3f4f6');
    }
  }, [darkMode]);

  // --- Handlers ---
  const handleProcess = () => {
    if (!textInput.trim()) {
      setStatus("ERROR: NO DATA.");
      return;
    }
    const result = smartSplit(textInput, parseInt(limit) || 2000);
    setChunks(result);
    setCopiedStates({});
    setActiveTab("output");
    setStatus(`SPLIT COMPLETE: ${result.length} PARTS.`);
    setMobileMenuOpen(false);
  };

  const handleCopy = (content, index) => {
    const total = chunks.length;
    const payload = `[START PART ${index}/${total}]\n${content}\n[END PART ${index}/${total}]`;
    navigator.clipboard.writeText(payload).then(() => {
      setCopiedStates(prev => ({ ...prev, [index]: true }));
      setStatus(`COPIED PART ${index}`);
    });
  };

  // --- Components ---
  
  const ControlPanel = () => (
    <div className="flex flex-col h-full">
      {/* Top Controls */}
      <div className="space-y-6">
        <div>
          <label className="text-xs font-bold opacity-70 mb-2 block tracking-wider uppercase">Word Limit</label>
          <div className="relative">
            <input 
              type="number" 
              pattern="[0-9]*" 
              value={limit}
              onChange={(e) => setLimit(e.target.value)}
              className={`w-full p-4 rounded-xl border font-mono text-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition-all
                ${darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
            />
          </div>
        </div>

        <button 
          onClick={handleProcess}
          className="w-full bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white font-bold py-4 rounded-xl shadow-lg active:scale-95 transition-all flex justify-center items-center gap-2 text-lg">
          <Scissors size={20} />
          EXECUTE SPLIT
        </button>

        {/* Settings Divider */}
        <div className="pt-6 border-t border-gray-700/20 space-y-3">
           
           {/* Dark Mode Toggle */}
           <button 
             onClick={() => setDarkMode(!darkMode)}
             className={`w-full flex items-center justify-between p-4 rounded-xl transition-all border
               ${darkMode ? 'bg-gray-800 border-gray-700 hover:bg-gray-700' : 'bg-white border-gray-200 hover:bg-gray-50'}`}>
             <span className="font-medium text-sm">Dark Mode</span>
             {darkMode ? <Moon size={20} className="text-blue-400" /> : <Sun size={20} className="text-orange-400" />}
           </button>

           {/* DOWNLOAD BUTTON (Offline Version) */}
           <a 
             href="/SplitMaster.exe" 
             download="SplitMaster_Setup.exe"
             className={`w-full flex items-center justify-between p-4 rounded-xl transition-all border group
               ${darkMode ? 'bg-gray-800 border-gray-700 hover:bg-gray-700' : 'bg-white border-gray-200 hover:bg-gray-50'}`}>
             <div className="flex items-center gap-3">
                <Monitor size={20} className="text-gray-400 group-hover:text-green-500 transition-colors" />
                <div className="text-left">
                    <span className="font-medium text-sm block">Desktop Version</span>
                    <span className="text-[10px] opacity-60 block">Download for Windows (.exe)</span>
                </div>
             </div>
             <Download size={18} className="opacity-50 group-hover:opacity-100" />
           </a>
        </div>
      </div>

      {/* FOOTER (Pushed to bottom) */}
      <div className="mt-auto pt-8 pb-2">
        <div className="flex justify-center gap-6 mb-4 opacity-60">
            {/* LINKEDIN LINK */}
            <a 
                href="https://www.linkedin.com/in/chaheth-senevirathne/" 
                target="_blank" 
                rel="noreferrer"
                className="hover:text-blue-500 transition-colors hover:scale-110 transform"
                title="LinkedIn Profile"
            >
                <Linkedin size={20} />
            </a>
            
            {/* GITHUB LINK - REPLACE 'YOUR_USERNAME' and 'REPO' */}
            <a 
                href="https://github.com/Chahethsen12/SplitMaster"
                target="_blank" 
                rel="noreferrer"
                className="hover:text-white transition-colors hover:scale-110 transform"
                title="View Source Code"
            >
                <Github size={20} />
            </a>
        </div>
        
        <div className="text-center">
            <p className="text-[10px] opacity-40 uppercase tracking-widest mb-1">Created By</p>
            <a 
                href="https://www.linkedin.com/in/chaheth-senevirathne/"
                target="_blank"
                rel="noreferrer"
                className="text-xs font-bold opacity-70 hover:opacity-100 hover:text-red-500 transition-colors"
            >
                CHAHETH SENEVIRATHNE
            </a>
            <p className="text-[10px] opacity-30 mt-2">© {new Date().getFullYear()} Split Master</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`h-[100dvh] flex flex-col md:flex-row font-sans overflow-hidden transition-colors duration-300 
      ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-100 text-gray-900'}`}>
      
      {/* ============================== */}
      {/* DESKTOP SIDEBAR */}
      {/* ============================== */}
      <aside className={`hidden md:flex w-80 p-6 flex-col shadow-2xl z-20 
        ${darkMode ? 'bg-gray-900 border-r border-gray-800' : 'bg-white border-r border-gray-200'}`}>
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-red-600 rounded-xl shadow-lg shadow-red-900/20">
            <Scissors className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">SPLIT MASTER</h1>
            <p className="text-xs opacity-60 font-mono">PROMPT COMMANDER</p>
          </div>
        </div>
        
        {/* Render Control Panel with Footer inside */}
        <ControlPanel />
      </aside>

      {/* ============================== */}
      {/* MOBILE HEADER */}
      {/* ============================== */}
      <header className={`md:hidden p-4 flex justify-between items-center z-30 border-b backdrop-blur-md sticky top-0
        ${darkMode ? 'bg-gray-900/90 border-gray-800' : 'bg-white/90 border-gray-200'}`}>
        <div className="flex items-center gap-2">
          <div className="p-2 bg-red-600 rounded-lg">
            <Scissors className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold tracking-tight">SPLIT MASTER</span>
        </div>
        <button 
          onClick={() => setMobileMenuOpen(true)}
          className={`p-2 rounded-lg border transition-colors ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-100 border-gray-200'}`}>
          <Settings size={20} />
        </button>
      </header>

      {/* ============================== */}
      {/* MOBILE DRAWER */}
      {/* ============================== */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex items-end justify-center">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className={`relative w-full max-w-lg h-[85vh] rounded-t-3xl p-6 shadow-2xl transform transition-transform animate-in slide-in-from-bottom duration-300 flex flex-col
            ${darkMode ? 'bg-gray-900 border-t border-gray-700' : 'bg-white border-t border-gray-200'}`}>
            
            <div className="flex justify-between items-center mb-6 shrink-0">
              <h2 className="text-lg font-bold">Configuration</h2>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 opacity-60 hover:opacity-100">
                <X size={24} />
              </button>
            </div>
            
            {/* Control Panel fills the rest of the drawer */}
            <div className="flex-1 overflow-y-auto">
                <ControlPanel />
            </div>
          </div>
        </div>
      )}

      {/* ============================== */}
      {/* MAIN CONTENT AREA */}
      {/* ============================== */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        
        {/* Navigation Tabs */}
        <div className={`flex border-b shrink-0 ${darkMode ? 'border-gray-800 bg-gray-900' : 'border-gray-200 bg-white'}`}>
          <button 
            onClick={() => setActiveTab('input')}
            className={`flex-1 py-4 text-center text-sm font-bold tracking-wide transition-all border-b-2
              ${activeTab === 'input' 
                ? 'border-red-500 text-red-500' 
                : 'border-transparent opacity-60'}`}>
            INPUT
          </button>
          <button 
            onClick={() => setActiveTab('output')}
            className={`flex-1 py-4 text-center text-sm font-bold tracking-wide transition-all border-b-2 relative
              ${activeTab === 'output' 
                ? 'border-red-500 text-red-500' 
                : 'border-transparent opacity-60'}`}>
            OUTPUT
            {chunks.length > 0 && (
              <span className="absolute top-3 ml-2 w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            )}
          </button>
        </div>

        {/* Content Container */}
        <div className="flex-1 relative overflow-hidden">
          
          {/* INPUT VIEW */}
          <div className={`absolute inset-0 transition-transform duration-300 transform 
            ${activeTab === 'input' ? 'translate-x-0' : '-translate-x-full'}`}>
            <textarea
              className={`w-full h-full p-6 resize-none focus:outline-none font-mono text-base leading-relaxed
                ${darkMode ? 'bg-gray-900 text-gray-300 placeholder-gray-700' : 'bg-gray-50 text-gray-800 placeholder-gray-400'}`}
              placeholder="Paste your prompt here..."
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
            />
          </div>

          {/* OUTPUT VIEW */}
          <div className={`absolute inset-0 transition-transform duration-300 transform bg-opacity-50
            ${activeTab === 'output' ? 'translate-x-0' : 'translate-x-full'}
            ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
            
            <div className="h-full overflow-y-auto p-4 md:p-8 pb-20">
              {chunks.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center opacity-30 gap-4">
                  <Scissors size={64} strokeWidth={1} />
                  <p className="font-mono text-sm">READY TO SPLIT</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {chunks.map((chunk, i) => {
                    const index = i + 1;
                    const isCopied = copiedStates[index];
                    
                    return (
                      <button
                        key={index}
                        onClick={() => handleCopy(chunk, index)}
                        className={`group relative overflow-hidden rounded-xl p-6 text-left transition-all duration-200 shadow-md border
                          ${isCopied 
                            ? 'bg-green-600 border-green-500 text-white transform scale-[0.98]' 
                            : darkMode 
                              ? 'bg-gray-800 border-gray-700 hover:border-gray-500 text-gray-200' 
                              : 'bg-white border-gray-200 hover:border-gray-300 text-gray-800'
                          }`}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-mono text-xs font-bold opacity-70">PART {index}</span>
                          {isCopied ? <Check size={18} /> : <Copy size={18} className="opacity-50 group-hover:opacity-100" />}
                        </div>
                        <div className="text-sm font-mono opacity-60 truncate">
                          {chunk.substring(0, 40)}...
                        </div>
                        <div className={`absolute bottom-0 left-0 h-1 w-full transition-all
                           ${isCopied ? 'bg-white/30' : 'bg-red-500/0 group-hover:bg-red-500'}`} 
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Global Status Footer */}
        <div className={`py-2 px-4 text-xs font-mono font-bold tracking-widest uppercase text-center border-t shrink-0
          ${darkMode ? 'bg-gray-950 border-gray-800' : 'bg-gray-200 border-gray-300'}
          ${status.includes("ERROR") ? "text-red-500" : "text-green-500"}`}>
          {`// ${status}`}
        </div>
      </main>
    </div>
  );
}

export default App;