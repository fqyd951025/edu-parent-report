import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Typography from '@mui/material/Typography';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import IconButton from '@mui/material/IconButton';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import AssessmentIcon from '@mui/icons-material/Assessment';
import { useReportStore } from '../stores/useReportStore';
import { EmptyState } from '../components/common/EmptyState';
import { formatDateCN } from '../utils/formatDate';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';

/** 报告列表页 */
export const ReportListPage: React.FC = () => {
  const navigate = useNavigate();
  const { reportList, refreshReportList, deleteReport } = useReportStore();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => {
    refreshReportList();
  }, [refreshReportList]);

  const handleDelete = () => {
    if (deleteId) {
      deleteReport(deleteId);
      setDeleteId(null);
    }
  };

  if (reportList.length === 0) {
    return (
      <EmptyState
        icon="📋"
        title="暂无报告"
        description="生成您的第一份诊断报告，了解孩子的学习状况"
        actionLabel="开始诊断"
        onAction={() => navigate('/form')}
      />
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="px-4 pt-4 pb-2">
        <Typography variant="h6" fontWeight={600}>
          我的报告
        </Typography>
      </div>

      <List sx={{ px: 2 }}>
        {reportList.map((item) => (
          <ListItem
            key={item.id}
            onClick={() => navigate(`/report/${item.id}`)}
            sx={{
              backgroundColor: '#FFFFFF',
              borderRadius: '12px',
              mb: 1.5,
              boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
              cursor: 'pointer',
              '&:hover': { backgroundColor: '#F9FAFB' },
            }}
            secondaryAction={
              <IconButton
                edge="end"
                onClick={(e) => {
                  e.stopPropagation();
                  setDeleteId(item.id);
                }}
                sx={{ color: '#D1D5DB' }}
              >
                <DeleteOutlineIcon fontSize="small" />
              </IconButton>
            }
          >
            <ListItemIcon sx={{ minWidth: '40px' }}>
              <AssessmentIcon sx={{ color: '#4F46E5' }} />
            </ListItemIcon>
            <ListItemText
              primary={
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-800">
                    诊断报告
                  </span>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor:
                        item.overallScore >= 75
                          ? '#D1FAE5'
                          : item.overallScore >= 60
                            ? '#FEF3C7'
                            : '#FEE2E2',
                      color:
                        item.overallScore >= 75
                          ? '#059669'
                          : item.overallScore >= 60
                            ? '#D97706'
                            : '#DC2626',
                    }}
                  >
                    {item.overallLevel}
                  </span>
                </div>
              }
              secondary={
                <Typography variant="caption" sx={{ color: '#9CA3AF' }}>
                  {formatDateCN(item.generatedAt)} · 综合分 {item.overallScore}
                </Typography>
              }
            />
          </ListItem>
        ))}
      </List>

      {/* 删除确认弹窗 */}
      <Dialog open={deleteId !== null} onClose={() => setDeleteId(null)}>
        <DialogTitle>确认删除</DialogTitle>
        <DialogContent>
          <Typography variant="body2">
            删除后无法恢复，确定要删除这份报告吗？
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteId(null)}>取消</Button>
          <Button
            variant="contained"
            color="error"
            onClick={handleDelete}
          >
            删除
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};
