/**
 * 系统模拟核心业务流控制脚本 (演示专用)
 * 支持流程：数据采集存储 -> 确认页无缝回显 -> 动画状态切换 -> OTP验证跳转
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 流程 1：转账数据采集与本地缓存 (transfer.html)
    // ==========================================
    const transferForm = document.getElementById('transferForm');
    if (transferForm) {
        transferForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // 严丝合缝采集转账页面各输入框对应的ID数据
            const fromAccount   = document.getElementById('fromAccount')?.value || '22151122105421701';
            const targetAccount = document.getElementById('targetAccount')?.value || '';
            const targetName    = document.getElementById('targetName')?.value || '';
            const amount        = document.getElementById('amount')?.value || '0';
            const purpose       = document.getElementById('purpose')?.value || '';

            // 安全暂存至本地临时浏览器存储区
            localStorage.setItem('tx_from', fromAccount);
            localStorage.setItem('tx_target', targetAccount);
            localStorage.setItem('tx_name', targetName);
            localStorage.setItem('tx_amount', amount);
            localStorage.setItem('tx_purpose', purpose);

            // 前进到信息确认页
            window.location.href = 'confirm.html';
        });
    }

    // ==========================================
    // 流程 2：确认页动态数据渲染接收 (confirm.html)
    // ==========================================
    if (window.location.pathname.includes('confirm.html')) {
        const rAccount  = document.getElementById('reviewAccount');
        const rTarget   = document.getElementById('reviewTarget');
        const rName     = document.getElementById('reviewName');
        const rAmount   = document.getElementById('reviewAmount');
        const rPurpose  = document.getElementById('reviewPurpose');

        // 如果页面存在对应的核对节点，立刻进行高保真回显渲染
        if (rAccount)  rAccount.textContent  = localStorage.getItem('tx_from') || '--';
        if (rTarget)   rTarget.textContent   = localStorage.getItem('tx_target') || '--';
        if (rName)     rName.textContent     = localStorage.getItem('tx_name') || '--';
        if (rAmount)   rAmount.textContent    = localStorage.getItem('tx_amount') || '0.00';
        if (rPurpose)  rPurpose.textContent  = localStorage.getItem('tx_purpose') || '--';
    }
});

// ==========================================
// 流程 3：融合您原有动画的 OTP 作用域切换函数
// ==========================================
function proceedToOTP() {
    const loading      = document.getElementById('confirmLoading');
    const summarySec   = document.getElementById('summarySection');
    const otpSec       = document.getElementById('otpSection');

    if (loading && summarySec && otpSec) {
        // 第一阶段：唤醒正在处理的遮罩层动画
        loading.classList.remove('hidden');

        // 第二阶段：模拟1.5秒校验延迟后，关闭动画并精确切换到安全验证码输入界面
        setTimeout(() => {
            loading.classList.add('hidden');
            summarySec.classList.add('hidden');
            otpSec.classList.remove('hidden');
        }, 1500);
    }
}

// ==========================================
// 流程 4：验证阶段处理与最终交易成功跳转
// ==========================================
function verifyOTP() {
    const otpInput = document.getElementById('otpInput');
    const loading  = document.getElementById('confirmLoading');

    if (!otpInput) return;

    // 宽松的模拟字符长度验证规范
    if (otpInput.value.length < 4) {
        alert('Please enter a valid simulated verification token.');
        return;
    }

    if (loading) {
        // 激活二次确认的等待动画效果
        loading.classList.remove('hidden');

        // 最终阶段：1.5秒后顺利迁移至最终的转账成功确认结果页
        setTimeout(() => {
            loading.classList.add('hidden');
            window.location.href = 'success.html';
        }, 1500);
    }
}

