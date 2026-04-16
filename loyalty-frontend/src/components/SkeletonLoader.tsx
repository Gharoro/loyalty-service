import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

export const CardSkeleton = () => (
  <div className="card">
    <div className="flex items-center gap-4 mb-4">
      <Skeleton circle width={48} height={48} />
      <div>
        <Skeleton width={100} height={16} className="mb-1" />
        <Skeleton width={150} height={24} />
      </div>
    </div>
  </div>
);

export const TableSkeleton = ({ rows = 5, columns = 5 }: { rows?: number, columns?: number }) => (
  <div className="card p-0 overflow-hidden">
    <div className="p-6 border-b border-color flex justify-between items-center" style={{ background: '#f8fafc' }}>
      <Skeleton width={200} height={28} />
      <Skeleton width={120} height={20} />
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left" style={{ width: '100%', minWidth: '800px' }}>
        <thead>
          <tr className="border-b border-color" style={{ background: '#f1f5f9' }}>
            {Array.from({ length: columns }).map((_, i) => (
              <th key={i} className="p-4">
                <Skeleton width={80} height={16} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <tr key={rowIndex} className="border-b border-color">
              {Array.from({ length: columns }).map((_, colIndex) => (
                <td key={colIndex} className="p-4">
                  <Skeleton height={20} width={colIndex === 0 ? 150 : 80} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
