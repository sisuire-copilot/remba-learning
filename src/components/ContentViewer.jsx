import { useState } from 'react';

function ContentViewer({ content, currentSection, onComplete, completed }) {
  const [expandedSections, setExpandedSections] = useState(new Set());
  
  const toggleSection = (sectionId) => {
    setExpandedSections(prev => {
      const next = new Set(prev);
      if (next.has(sectionId)) next.delete(sectionId);
      else next.add(sectionId);
      return next;
    });
  };
  
  const renderSection = (section, depth = 0) => {
    const isExpanded = expandedSections.has(section.id);
    const hasSubsections = section.subsections && section.subsections.length > 0;
    
    return (
      <div key={section.id} className={`section-item depth-${depth}`}>
        <div 
          className="section-header"
          onClick={() => hasSubsections && toggleSection(section.id)}
          style={{ paddingLeft: `${depth * 1.5}rem` }}
        >
          <h3 className="section-title">{section.title}</h3>
          {hasSubsections && (
            <span className={`expand-icon ${isExpanded ? 'expanded' : ''}`}>▼</span>
          )}
        </div>
        <div className={`section-content ${isExpanded ? 'expanded' : 'collapsed'}`}>
          {section.content.map((item, i) => renderContentItem(item, i))}
          {isExpanded && section.subsections?.map(sub => renderSection(sub, depth + 1))}
        </div>
      </div>
    );
  };
  
  const renderContentItem = (item, index) => {
    switch (item.type) {
      case 'paragraph':
        return <p key={index} className="content-paragraph">{item.text}</p>;
      case 'list':
        return (
          <ul key={index} className="content-list">
            {item.items.map((text, i) => <li key={i}>{text}</li>)}
          </ul>
        );
      case 'quote':
        return <blockquote key={index} className="content-quote">{item.text}</blockquote>;
      case 'code':
        return <pre key={index} className="content-code"><code>{item.text}</code></pre>;
      case 'table':
        return (
          <div key={index} className="content-table-wrapper">
            <table>
              <tbody>
                {item.rows.map((row, ri) => (
                  <tr key={ri}>
                    {row.map((cell, ci) => (
                      <td key={ci}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      default:
        return null;
    }
  };
  
  const allSections = content.sections || [];
  const currentIndex = allSections.findIndex(s => s.id === currentSection?.id);
  const progress = allSections.length > 0 ? ((currentIndex + 1) / allSections.length) * 100 : 0;
  
  return (
    <div className="content-viewer">
      <div className="reading-progress">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>
        <span className="progress-text">{Math.round(progress)}% 完了</span>
      </div>
      
      <div className="sections-container">
        {allSections.map(section => renderSection(section))}
      </div>
      
      {!completed && (
        <button className="btn-complete" onClick={onComplete}>
          ✅ このコースを修了する (+100 XP)
        </button>
      )}
    </div>
  );
}

export default ContentViewer;